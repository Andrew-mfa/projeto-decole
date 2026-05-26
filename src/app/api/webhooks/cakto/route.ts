import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    // Verify secret token sent by Cakto
    const token = req.nextUrl.searchParams.get("token");
    if (
      process.env.CAKTO_WEBHOOK_SECRET &&
      token !== process.env.CAKTO_WEBHOOK_SECRET
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    // Cakto payload: { event, data: { customer: { name, email }, transaction: { id, status } } }
    const event: string = body.event ?? "";
    const customer = body.data?.customer ?? body.customer ?? {};
    const transactionId =
      body.data?.transaction?.id ?? body.data?.order?.id ?? "";

    const isPaid =
      event === "payment.approved" ||
      event === "payment.completed" ||
      event === "order.paid";

    const isRefunded =
      event === "payment.refunded" ||
      event === "payment.chargeback" ||
      event === "order.refunded";

    if (!isPaid && !isRefunded) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const email: string = customer.email ?? "";
    const name: string = customer.name ?? "";

    if (!email) {
      return NextResponse.json({ error: "No email in payload" }, { status: 400 });
    }

    const supabase = createServerClient();

    if (isRefunded) {
      await supabase
        .from("profiles")
        .update({ subscription_status: "cancelled" })
        .eq("email", email);
      return NextResponse.json({ ok: true });
    }

    // Create or retrieve Supabase Auth user
    const { data: existingUsers } = await supabase.auth.admin.listUsers();
    const existing = existingUsers?.users?.find((u) => u.email === email);

    let userId: string;
    let magicLink = "";

    if (existing) {
      userId = existing.id;
      await supabase
        .from("profiles")
        .update({ subscription_status: "active", cakto_transaction_id: transactionId })
        .eq("id", userId);
    } else {
      const { data: created, error: createError } =
        await supabase.auth.admin.createUser({
          email,
          email_confirm: true,
          user_metadata: { name },
        });

      if (createError || !created?.user) {
        console.error("Cakto — create user error:", createError);
        return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
      }

      userId = created.user.id;

      await supabase.from("profiles").upsert({
        id: userId,
        email,
        name: name || "Aluna",
        plan: "premium",
        subscription_status: "active",
        cakto_transaction_id: transactionId,
      });
    }

    // Generate magic link so user can set their password / log in
    const { data: linkData } = await supabase.auth.admin.generateLink({
      type: "magiclink",
      email,
    });
    magicLink = linkData?.properties?.action_link ?? "";

    // Send welcome email via Resend
    if (process.env.RESEND_API_KEY && magicLink) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const from = process.env.RESEND_FROM_EMAIL || "noreply@projetodecole.com.br";
      await resend.emails.send({
        from: `Projeto Decole <${from}>`,
        to: email,
        subject: "Bem-vinda ao Projeto Decole! Seu acesso está pronto",
        html: buildWelcomeHtml(name, magicLink),
      });
    }

    return NextResponse.json({ ok: true, userId });
  } catch (error) {
    console.error("Cakto webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}

function buildWelcomeHtml(name: string, loginUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background:#F5F0E4;font-family:sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(45,74,56,.12);">
    <div style="background:linear-gradient(135deg,#2D4A38,#3a8c64);padding:36px 32px 28px;text-align:center;">
      <h1 style="margin:0;color:#fff;font-size:24px;font-weight:800;">Projeto Decole ✈️</h1>
      <p style="margin:8px 0 0;color:rgba(255,255,255,.8);font-size:14px;">Seu programa de 21 dias começa agora</p>
    </div>
    <div style="padding:32px;">
      <p style="font-size:16px;color:#1d4730;font-weight:700;margin-bottom:8px;">Olá, ${name || "bem-vinda"}! 🎉</p>
      <p style="font-size:14px;color:#555;line-height:1.6;">
        Sua compra foi confirmada e seu acesso ao Projeto Decole está pronto.<br />
        Clique no botão abaixo para entrar na plataforma e começar seus 21 dias.
      </p>
      <div style="text-align:center;margin:28px 0;">
        <a href="${loginUrl}" style="display:inline-block;background:linear-gradient(135deg,#2D4A38,#3a8c64);color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:14px 32px;border-radius:12px;">
          Acessar minha conta →
        </a>
      </div>
      <p style="font-size:12px;color:#999;text-align:center;">
        O link acima é válido por 24 horas. Caso expire, acesse o site e clique em "Entrar".
      </p>
    </div>
    <div style="background:#f9f9f9;padding:16px 32px;text-align:center;border-top:1px solid #eee;">
      <p style="font-size:11px;color:#aaa;margin:0;">Projeto Decole · Dra. Francinne, Karine &amp; Carol</p>
    </div>
  </div>
</body>
</html>`;
}
