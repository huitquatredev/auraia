/**
 * Vercel function — POST /api/contact
 *
 * Sends the contact form through Resend when the environment is configured.
 * Without RESEND_API_KEY / CONTACT_FROM, the frontend falls back to a
 * prefilled mailto: link. Nothing is silently discarded.
 */
const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'invalid_json' });
    }
  }
  const { name = '', email = '', subject = '', message = '', company = '' } = body;

  // Honeypot: pretend success, send nothing.
  if (String(company).trim()) return res.status(200).json({ ok: true });

  if (
    !String(name).trim() ||
    !String(email).trim() ||
    !String(subject).trim() ||
    !String(message).trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))
  ) {
    return res.status(400).json({ error: 'invalid_fields' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO || 'contact@auraiastudio.fr';

  if (!apiKey || !from) {
    return res.status(503).json({ error: 'email_not_configured' });
  }

  const text = [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Objet : ${subject}`,
    '',
    message,
  ].join('\n');

  const html = `
    <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
    <p><strong>E-mail :</strong> ${escapeHtml(email)}</p>
    <p><strong>Objet :</strong> ${escapeHtml(subject)}</p>
    <p style="white-space:pre-line">${escapeHtml(message)}</p>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Auraia] ${subject}`,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('Resend error', response.status, detail.slice(0, 300));
      return res.status(502).json({ error: 'email_failed' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Contact error', error);
    return res.status(502).json({ error: 'email_failed' });
  }
}
