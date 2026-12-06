import { CONTACT_EMAIL } from "./default-content";

interface Attachment {
  filename: string;
  contentType: string;
  base64: string;
}

const validEmail = (v?: string) => !!v && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export async function sendInquiryMail(input: {
  name: string;
  email: string;
  service?: string;
  message: string;
  deadline?: string;
  attachment?: Attachment;
}) {
  const opts = { ...input, service: input.service || "Nije navedeno" };
  const key = process.env.MAILJET_API_KEY;
  const secret = process.env.MAILJET_SECRET_KEY;
  const sender = process.env.SITE_MAIL_SENDER?.trim();
  if (!key || !secret || !validEmail(sender)) throw new Error("Mailjet nije podešen");

  const receiver = validEmail(process.env.SITE_MAIL_RECEIVER) ? process.env.SITE_MAIL_RECEIVER!.trim() : CONTACT_EMAIL;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

  const html = `
    <h2>Novi upit sa sajta Sveznalica</h2>
    <p><b>Ime i prezime:</b> ${esc(opts.name)}</p>
    <p><b>E-mail:</b> ${esc(opts.email)}</p>
    <p><b>Usluga:</b> ${esc(opts.service)}</p>
    <p><b>Rok:</b> ${esc(opts.deadline || "nije naveden")}</p>
    <p><b>Opis zahteva:</b><br>${esc(opts.message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.mailjet.com/v3.1/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(`${key}:${secret}`).toString("base64"),
    },
    body: JSON.stringify({
      Messages: [
        {
          From: { Email: sender, Name: "Sveznalica sajt" },
          To: [{ Email: receiver }],
          ReplyTo: { Email: opts.email, Name: opts.name },
          Subject: `Novi upit: ${opts.service} – ${opts.name}`,
          HTMLPart: html,
          TextPart: `Ime: ${opts.name}\nE-mail: ${opts.email}\nUsluga: ${opts.service}\nRok: ${opts.deadline || "-"}\n\n${opts.message}`,
          ...(opts.attachment && {
            Attachments: [
              { ContentType: opts.attachment.contentType, Filename: opts.attachment.filename, Base64Content: opts.attachment.base64 },
            ],
          }),
        },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Mailjet ${res.status}: ${await res.text()}`);
}
