import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

// Angie, 2026-12-07: Services menu reads Websites, Social media, SEO / Hosting, Real estate, Travel.
const ORDER: Record<string, number> = {
  websites: 1,
  'social-media': 2,
  'seo-aeo-geo': 3,
  hosting: 4,
  'real-estate-marketing': 5,
  'travel-marketing': 6,
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const [slug, order] of Object.entries(ORDER)) {
    await payload.update({ collection: 'services', where: { slug: { equals: slug } }, data: { order } as any, req })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
