import { serviceRoute } from '@/site/routes'

export const dynamic = 'force-dynamic'

export const GET = async (req: Request, ctx: { params: Promise<{ slug: string }> }) =>
  serviceRoute(req, 'en', (await ctx.params).slug)
