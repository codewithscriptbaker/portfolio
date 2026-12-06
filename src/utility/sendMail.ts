import { Resend } from "resend";

export const sendMail = async function (
  name: string,
  email: string | "SELF",
  subject: string,
  message: string,
): Promise<{ status: number; message: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL ?? "contact@cleancraft.dev";
  const from =
    process.env.RESEND_FROM_EMAIL ?? "CleanCraft <onboarding@resend.dev>";

  if (!apiKey) {
    return { status: 500, message: "Internal server error" };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email === "SELF" ? to : email,
      subject: `Portfolio: [${subject}]`,
      text: `${name}: <${email}>\n${message}`,
    });

    if (error) {
      return { status: 500, message: "Failed to send mail" };
    }

    return { status: 200, message: "Mail send successfully" };
  } catch {
    return { status: 500, message: "Failed to send mail" };
  }
};
