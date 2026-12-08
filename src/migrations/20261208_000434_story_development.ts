import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`home_locales\` ADD \`s5t\` text;`)
  await db.run(sql`ALTER TABLE \`home_locales\` ADD \`s5p\` text;`)
  // Angie, 2026-12-07: story gets a Development step after Design; Google and Booked move to 4 and 5.
  const NEW = {
    en: {
      s3t: 'Developed',
      s3p: 'Built on the platform you choose: a fast **AI-built site with its own CMS**, WordPress, Wix or anything else. __You decide__, I build it.',
      s5p: 'Direct bookings and messages land in your inbox, with **no commission**. I connect your booking engine and channel manager so every calendar stays in sync.',
    },
    es: {
      s3t: 'Desarrollo',
      s3p: 'En la plataforma que elijas: un sitio rápido **hecho con IA y su propio CMS**, WordPress, Wix o cualquier otra. __Tú decides__ y yo lo construyo.',
      s5p: 'Las reservas directas y los mensajes llegan a tu correo, **sin comisiones**. Conecto tu motor de reservas y tu channel manager para que todos los calendarios estén sincronizados.',
    },
  }
  for (const l of ['en', 'es'] as const) {
    const h: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (h?.s5t) continue
    await payload.updateGlobal({
      slug: 'home',
      locale: l,
      req,
      data: { s5t: h?.s4t, s4t: h?.s3t, s4p: h?.s3p, ...NEW[l] } as any,
    })
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`home_locales\` DROP COLUMN \`s5t\`;`)
  await db.run(sql`ALTER TABLE \`home_locales\` DROP COLUMN \`s5p\`;`)
}
