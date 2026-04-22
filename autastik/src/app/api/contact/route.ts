function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isReasonableLength(value: string, max: number) {
  return value.trim().length <= max;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const rawName = isRecord(body) ? body.name : undefined;
  const rawEmail = isRecord(body) ? body.email : undefined;
  const rawMessage = isRecord(body) ? body.message : undefined;

  if (
    !isNonEmptyString(rawName) ||
    !isNonEmptyString(rawEmail) ||
    !isNonEmptyString(rawMessage)
  ) {
    return Response.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const message = rawMessage.trim();

  if (
    !isReasonableLength(name, 120) ||
    !isReasonableLength(email, 200) ||
    !isReasonableLength(message, 5000)
  ) {
    return Response.json(
      { ok: false, error: "Please shorten your message and try again." },
      { status: 400 },
    );
  }

  // Note: This is intentionally a lightweight implementation. It can be wired to an
  // email provider (Resend, Postmark, etc.) without changing the client contract.
  console.log("[Autastiq contact]", {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  });

  return Response.json({ ok: true });
}

