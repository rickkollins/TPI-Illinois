import { EmailAPIError } from '@lovable.dev/email-js'
import { contactSchema } from './contact-schema'
import { sendTemplateEmail } from './email-templates/send-email'

const attempts = new Map<string, { count: number; expires: number }>()

export async function handleContact(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin || origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Please submit from our Contact page.' }, { status: 403 })
  }
  const ip = request.headers.get('cf-connecting-ip') || 'local'
  const now = Date.now()
  for (const [key, entry] of attempts) if (entry.expires <= now) attempts.delete(key)
  const attempt = attempts.get(ip) || { count: 0, expires: now + 60_000 }
  if (attempt.count >= 3 || attempts.size >= 10000) {
    return Response.json({ error: 'Please wait a minute before trying again.' }, { status: 429, headers: { 'Retry-After': '60' } })
  }
  attempt.count++
  attempts.set(ip, attempt)
  const raw = await request.text()
  if (raw.length > 20000) return Response.json({ error: 'Your message is too long.' }, { status: 413 })
  let input: unknown
  try { input = JSON.parse(raw) } catch { return Response.json({ error: 'Please check your information.' }, { status: 400 }) }
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) return Response.json({ error: 'Please check your information.' }, { status: 400 })
  const { submissionId, website, ...data } = parsed.data
  try {
    const result = await sendTemplateEmail('office-inquiry', 'office@tpi-illinois.com', {
      templateData: data,
      replyTo: data.email,
      idempotencyKey: `office-inquiry-${submissionId}`,
    })
    if (!result.sent) return Response.json({ error: 'Your information could not be emailed. Please call (847) 483-0800.' }, { status: 422 })
    return Response.json({ sent: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const limited = error instanceof EmailAPIError && error.status === 429
    return Response.json({ error: limited ? 'Please wait before trying again.' : 'Your information could not be emailed. Please try again or call (847) 483-0800.' }, {
      status: limited ? 429 : 503,
      headers: limited ? { 'Retry-After': String(error.retryAfterSeconds ?? 60) } : {},
    })
  }
}