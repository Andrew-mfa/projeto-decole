import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  welcomeEmail,
  newPatientNotification,
  dietSentEmail,
  streakEmail,
  achievementEmail,
  weeklyProgressEmail,
} from "@/lib/emails/templates";

const FROM = process.env.RESEND_FROM_EMAIL || "noreply@projetodecole.com.br";
const TEAM_EMAIL = "equipe@projetodecole.com.br";

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Email service not configured" }, { status: 503 });
  }
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const body = await req.json();
    const { type, to, data } = body;

    let emailContent: { subject: string; html: string } | null = null;
    let toEmail = to;

    switch (type) {
      case "welcome":
        emailContent = welcomeEmail(data);
        break;
      case "new_patient":
        emailContent = newPatientNotification(data);
        toEmail = TEAM_EMAIL;
        break;
      case "diet_sent":
        emailContent = dietSentEmail(data);
        break;
      case "streak":
        emailContent = streakEmail(data);
        break;
      case "achievement":
        emailContent = achievementEmail(data);
        break;
      case "weekly_progress":
        emailContent = weeklyProgressEmail(data);
        break;
      default:
        return NextResponse.json({ error: "Unknown email type" }, { status: 400 });
    }

    if (!emailContent) {
      return NextResponse.json({ error: "Failed to generate email" }, { status: 500 });
    }

    const result = await resend.emails.send({
      from: `Projeto Decole <${FROM}>`,
      to: toEmail,
      subject: emailContent.subject,
      html: emailContent.html,
    });

    return NextResponse.json({ success: true, id: result.data?.id });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
