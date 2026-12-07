import { getPayload } from 'payload'
import config from '@payload-config'

export const dynamic = 'force-dynamic'

const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '')
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

export async function POST(req: Request) {
  let d: Record<string, unknown>
  try {
    d = await req.json()
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400)
  }
  // Bots fill the hidden field or send the form instantly; pretend it worked.
  if (clip(d.website, 200) || Number(d.elapsed) < 2500) return json({ ok: true })

  const name = clip(d.name, 120)
  const email = clip(d.email, 200)
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'missing' }, 422)
  const services = Array.isArray(d.services) ? d.services.map((s) => clip(s, 80)).filter(Boolean).slice(0, 20) : []

  const payload = await getPayload({ config })
  await payload.create({
    collection: 'messages',
    overrideAccess: true,
    data: {
      name,
      email,
      phone: clip(d.phone, 60),
      industry: clip(d.industry, 120),
      services: services.join(', '),
      otherServices: clip(d.otherServices, 2000),
      message: clip(d.message, 5000),
      language: d.language === 'es' ? 'es' : 'en',
      page: clip(d.page, 300),
      status: 'new',
    },
  })
  return json({ ok: true })
}
