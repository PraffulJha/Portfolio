import sgMail from "@sendgrid/mail";
import Mailgun from "mailgun.js";

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

interface ContactEmailParams {
    name: string;
    email: string;
    message: string;
}
const mailgun = new Mailgun(FormData);
const mg = mailgun.client({
    username: "api",
    key: process.env.MAILGUN_API_KEY!,
});

export async function sendContactEmail({ name, email, message }: ContactEmailParams) {
    const to = process.env.CONTACT_EMAIL_TO! || email;
    const from = process.env.CONTACT_EMAIL_FROM! || "praffuljha1234@gmail.com";

    // Email to YOU (notification)
    await sgMail.send({
        to,
        from,
        subject: `New Contact Form Message from ${name}`,
        html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `,
    });

    // Auto-reply to the SENDER
    await sgMail.send({
        to: email,
        from,
        subject: `Thanks for reaching out, ${name}!`,
        html: `
      <h2>Thanks for your message!</h2>
      <p>Hi ${name},</p>
      <p>We've received your message and will get back to you shortly.</p>
      <br/>
      <p><em>Your message:</em></p>
      <blockquote>${message.replace(/\n/g, "<br/>")}</blockquote>
    `,
    });
}

export async function sendMailContactEmail({ name, email, message }: ContactEmailParams) {
    const domain = process.env.MAILGUN_DOMAIN!;

    // Notification to you
    await mg.messages.create(domain, {
        from: process.env.CONTACT_EMAIL_FROM!,
        to: process.env.CONTACT_EMAIL_TO!,
        subject: `New Contact Form Message from ${name}`,
        html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `,
    });

    // Auto-reply to sender
    await mg.messages.create(domain, {
        from: process.env.CONTACT_EMAIL_FROM!,
        to: email,
        subject: `Thanks for reaching out, ${name}!`,
        html: `
      <h2>Thanks for your message!</h2>
      <p>Hi ${name}, we've received your message and will get back to you shortly.</p>
      <blockquote>${message.replace(/\n/g, "<br/>")}</blockquote>
    `,
    });
}