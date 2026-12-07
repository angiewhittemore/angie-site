import { robotsRoute } from '@/site/routes'

export const dynamic = 'force-dynamic'

export const GET = (req: Request) => robotsRoute(req)
