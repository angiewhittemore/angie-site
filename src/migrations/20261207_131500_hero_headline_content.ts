import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: a rotating headline that speaks to travel, hospitality and real estate.
const OLD = { en: 'your person for everything web.', es: 'tu persona para todo lo web.' }
const NEXT = {
  en: {
    h1a: '¡Hola! I’m Angie.',
    h1b: 'I bring more',
    h1Rotate: 'guests to your hotel.\nbookings to your rental.\ntravelers to your tours.\nbuyers to your listings.',
    lede: 'Since 2009 I have built websites and marketing for hotels, vacation rentals, tours and real estate in Panama. Seventeen years of learning what makes guests book and buyers call.',
  },
  es: {
    h1a: '¡Hola! Soy Angie.',
    h1b: 'Llevo más',
    h1Rotate: 'huéspedes a tu hotel.\nreservas a tu alquiler.\nviajeros a tus tours.\ncompradores a tus propiedades.',
    lede: 'Desde 2009 creo sitios web y marketing para hoteles, alquileres vacacionales, tours y bienes raíces en Panamá. Diecisiete años aprendiendo qué hace que un huésped reserve y un comprador llame.',
  },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (home?.h1b === OLD[l]) await payload.updateGlobal({ slug: 'home', locale: l, req, data: NEXT[l] as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
