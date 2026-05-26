import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const supabase = createServerClient();

    const { event, data } = body;

    if (event === "PURCHASE_APPROVED" || event === "PURCHASE_COMPLETE") {
      const email = data?.buyer?.email;
      const name = data?.buyer?.name;
      const product = data?.product?.name?.toLowerCase() || "";

      let plan: "starter" | "premium" | "vip" = "premium";
      if (product.includes("vip")) plan = "vip";
      else if (product.includes("starter")) plan = "starter";

      // Update user plan in database
      if (email) {
        await supabase
          .from("profiles")
          .update({
            plan,
            subscription_status: "active",
            hotmart_subscription_id: data?.subscription?.subscriber?.code,
          })
          .eq("email", email);

        // Send welcome email
        await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/emails/send`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "welcome",
            to: email,
            data: { name: name || email, email, plan },
          }),
        });
      }
    }

    if (event === "SUBSCRIPTION_CANCELLATION") {
      const email = data?.buyer?.email;
      if (email) {
        await supabase
          .from("profiles")
          .update({ subscription_status: "cancelled" })
          .eq("email", email);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Hotmart webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
