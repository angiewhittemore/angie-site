import { homeRoute } from '@/site/routes'

export const dynamic = 'force-dynamic'

export const GET = (req: Request) => homeRoute(req, 'es')
