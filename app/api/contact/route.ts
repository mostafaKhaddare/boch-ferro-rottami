import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

type Payload = {
  nome?: string;
  azienda?: string;
  telefono?: string;
  email?: string;
  comune?: string;
  materiale?: string;
  quantita?: string;
  messaggio?: string;
  servizio?: string;
  website?: string;
  privacyConsent?: string;
};

const MAX_LENGTHS: Record<keyof Payload, number> = {
  nome: 100,
  azienda: 120,
  telefono: 50,
  email: 150,
  comune: 120,
  materiale: 120,
  quantita: 200,
  messaggio: 2000,
  servizio: 120,
  website: 0,
  privacyConsent: 3
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: Payload;
  let photo: File | undefined;
  try {
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      const form = await request.formData();
      body = Object.fromEntries([...form.entries()].filter(([, value]) => typeof value === "string")) as Payload;
      const candidate = form.get("foto");
      if (candidate instanceof File && candidate.size > 0) photo = candidate;
    } else {
      body = (await request.json()) as Payload;
    }
  } catch {
    return NextResponse.json({ error: "Richiesta non valida." }, { status: 400 });
  }

  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  if (body.privacyConsent !== "yes") {
    return NextResponse.json({ error: "Per inviare la richiesta, conferma di aver letto l'informativa privacy." }, { status: 400 });
  }

  if (photo) {
    const signatures: Record<string, number[]> = {
      "image/jpeg": [0xff, 0xd8, 0xff],
      "image/png": [0x89, 0x50, 0x4e, 0x47],
      "image/webp": [0x52, 0x49, 0x46, 0x46]
    };
    const signature = signatures[photo.type];
    const bytes = new Uint8Array(await photo.slice(0, 12).arrayBuffer());
    const matches = signature && signature.every((byte, index) => bytes[index] === byte) &&
      (photo.type !== "image/webp" || String.fromCharCode(...bytes.slice(8, 12)) === "WEBP");
    if (photo.size > 5 * 1024 * 1024 || !matches) {
      return NextResponse.json({ error: "La foto deve essere JPG, PNG o WebP e non superare 5 MB." }, { status: 400 });
    }
  }

  const required = [body.nome, body.telefono, body.comune, body.materiale, body.messaggio];
  if (required.some((v) => !String(v ?? "").trim())) {
    return NextResponse.json({ error: "Compila i campi obbligatori." }, { status: 400 });
  }

  const oversized = (Object.keys(MAX_LENGTHS) as Array<keyof Payload>).some((key) => {
    const value = body[key];
    return typeof value !== "undefined" && String(value).length > MAX_LENGTHS[key];
  });
  if (oversized) {
    return NextResponse.json({ error: "Uno o più campi superano la lunghezza consentita." }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL ?? process.env.NEXT_PUBLIC_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL ?? "BOCH FERRO ROTTAMI <onboarding@resend.dev>";

  if (!to || !apiKey) {
    return NextResponse.json(
      { error: "Invio non disponibile al momento. Puoi contattarci tramite i canali indicati nella pagina Contatti." },
      { status: 503 }
    );
  }

  const rows: Array<[string, string]> = [
    ["Nome", body.nome],
    ["Azienda", body.azienda],
    ["Telefono", body.telefono],
    ["Email", body.email],
    ["Comune", body.comune],
    ["Servizio richiesto", body.servizio],
    ["Materiale", body.materiale],
    ["Quantità indicativa", body.quantita],
    ["Messaggio", body.messaggio]
  ]
    .filter((entry): entry is [string, string] => Boolean(String(entry[1] ?? "").trim()))
    .map(([key, value]) => [key, String(value).trim()] as [string, string]);

  const subject = `Richiesta contatto sito - ${safeHeader(String(body.nome))} (${safeHeader(String(body.comune))})`;
  const text = rows.map(([key, value]) => `${key}: ${value}`).join("\n");
  const html = `<h2>Nuova richiesta dal sito</h2><table cellpadding="6" cellspacing="0" border="0">${rows
    .map(
      ([key, value]) =>
        `<tr><td><strong>${escapeHtml(key)}</strong></td><td>${escapeHtml(value).replace(/\n/g, "<br/>")}</td></tr>`
    )
    .join("")}</table>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      text,
      html,
      replyTo: body.email?.trim() || undefined,
      ...(photo ? { attachments: [{ filename: photo.name.replace(/[^\w.-]/g, "_"), content: Buffer.from(await photo.arrayBuffer()) }] } : {})
    });

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error("[contact] Errore invio email:", detail);
    return NextResponse.json(
      { error: "Invio email non riuscito.", detail: process.env.NODE_ENV === "development" ? detail : undefined },
      { status: 502 }
    );
  }
}
