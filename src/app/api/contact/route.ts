import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;

  if (!apiKey || !recipient) {
    return NextResponse.json(
      { error: "Le formulaire n'est pas encore configuré." },
      { status: 500 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Champ piège : un humain ne le voit pas, un robot le remplit
  if (clean(body.website, 200).length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);

  if (name.length < 2) {
    return NextResponse.json({ error: "Indiquez votre nom." }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "L'adresse email n'est pas valide." },
      { status: 400 },
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Votre message doit faire au moins 10 caractères." },
      { status: 400 },
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [recipient],
      reply_to: email,
      subject: `Nouveau message de ${name} via le portfolio`,
      text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        error:
          "Le message n'a pas pu être envoyé. Réessayez ou écrivez-moi directement par email.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
