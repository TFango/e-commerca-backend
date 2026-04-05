import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function sendEmail(to: string, code: string) {
  const msg = {
    to,
    from: process.env.EMAIL_FROM!,
    subject: "Tu codigo de acceso",
    text: `Tu codigo es: ${code}`,
    html: `<strong>Tu codigo es: ${code}</strong>`,
  };

  await sgMail.send(msg);
}
