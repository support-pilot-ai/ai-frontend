import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import { parseContactPayload } from '@/lib/contact-schema'
import { escapeHtml } from '@/lib/html-escape'

export const dynamic = 'force-dynamic'

function getEnv() {
  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO
  const from = process.env.CONTACT_FROM
  return { key, to, from }
}

export async function POST(request: Request) {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  const parsed = parseContactPayload(json)
  if (!parsed.success) {
    return NextResponse.json({ error: 'validation_failed' }, { status: 400 })
  }

  const { name, email, company, message, website } = parsed.data

  // Honeypot popunjen = vjerovatno bot; vraćamo isti odgovor da ne otkrijemo logiku
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 })
  }

  const { key, to, from } = getEnv()
  if (!key || !to || !from) {
    console.error('[contact] Missing RESEND_API_KEY, CONTACT_TO, or CONTACT_FROM')
    return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeCompany = company ? escapeHtml(company) : ''
  const safeMessage = message ? escapeHtml(message).replace(/\n/g, '<br/>') : ''

  const html = `
    <h2>Novi upit sa sajta</h2>
    <p><strong>Ime:</strong> ${safeName}</p>
    <p><strong>Email:</strong> ${safeEmail}</p>
    ${safeCompany ? `<p><strong>Kompanija:</strong> ${safeCompany}</p>` : ''}
    ${safeMessage ? `<p><strong>Poruka:</strong><br/>${safeMessage}</p>` : '<p><em>Poruka nije unesena.</em></p>'}
  `.trim()

  const resend = new Resend(key)
  const { error } = await resend.emails.send({
    from,
    to: to.split(',').map((s) => s.trim()).filter(Boolean),
    replyTo: email,
    subject: `Kontakt: ${name.replace(/[\r\n]+/g, ' ')}`.slice(0, 998),
    html,
    text: [
      `Ime: ${name}`,
      `Email: ${email}`,
      company ? `Kompanija: ${company}` : null,
      message ? `Poruka:\n${message}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  })

  if (error) {
    console.error('[contact] Resend error:', error)
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }

  return NextResponse.json({ ok: true }, { status: 200 })
}
