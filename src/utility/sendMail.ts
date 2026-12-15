import { Resend } from "resend";

export const sendMail = async function (
  name: string,
  email: string | "SELF",
  subject: string,
  message: string,
): Promise<{ status: number; message: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL ?? "contact@cleancraft.dev";
  // Requires cleancraft.dev to be verified in Resend (done).
  const from =
    process.env.RESEND_FROM_EMAIL ?? "CleanCraft <contact@cleancraft.dev>";

  if (!apiKey) {
    console.error("[sendMail] RESEND_API_KEY is not set");
    return { status: 500, message: "Email service is not configured" };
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
      console.error("[sendMail] Resend error:", error);
      return {
        status: 500,
        message: error.message || "Failed to send mail",
      };
    }

    return { status: 200, message: "Mail send successfully" };
  } catch (err) {
    console.error("[sendMail] Unexpected error:", err);
    return { status: 500, message: "Failed to send mail" };
  }
};
