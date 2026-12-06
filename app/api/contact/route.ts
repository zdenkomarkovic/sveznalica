import { NextResponse } from "next/server";
import { z } from "zod";
import { sendInquiryMail } from "@/lib/mail";

export const runtime = "nodejs";

const MAX_FILE = 4 * 1024 * 1024; // 4 MB
const ALLOWED = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
  "image/jpeg",
  "image/png",
  "image/webp",
];

const schema = z.object({
  name: z.string().trim().min(2, "Unesite ime i prezime").max(100),
  email: z.string().trim().email("Unesite ispravnu e-mail adresu"),
  service: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10, "Opis mora imati najmanje 10 karaktera").max(4000),
  deadline: z.string().trim().max(50).optional(),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const parsed = schema.safeParse(
      Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")),
    );
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Neispravni podaci" }, { status: 400 });
    }
    // Bot je popunio skriveno polje – pretvaramo se da je uspelo
    if (parsed.data.website) return NextResponse.json({ ok: true });

    let attachment;
    const file = form.get("file");
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE) {
        return NextResponse.json({ ok: false, error: "Fajl je prevelik (najviše 4 MB)." }, { status: 400 });
      }
      if (!ALLOWED.includes(file.type)) {
        return NextResponse.json(
          { ok: false, error: "Dozvoljeni formati: PDF, Word, PowerPoint, TXT, JPG, PNG." },
          { status: 400 },
        );
      }
      attachment = {
        filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 100),
        contentType: file.type,
        base64: Buffer.from(await file.arrayBuffer()).toString("base64"),
      };
    }

    await sendInquiryMail({ ...parsed.data, attachment });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Kontakt forma:", e);
    return NextResponse.json(
      { ok: false, error: "Slanje nije uspelo. Pokušajte ponovo ili nam pišite na e-mail." },
      { status: 500 },
    );
  }
}
