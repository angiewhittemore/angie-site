import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: highlight keywords like bridges-agency.com/system.
// Markup in Homepage texts: [word] = blue box, *word* = italic serif, **word** = bold, __word__ = underline.
// Each text is only replaced if it still equals the old text.
const SWAP: Record<'en' | 'es', Record<string, [string, string]>> = {
  en: {
    h1Rotate: [
      'guests to your hotel.\nbookings to your rental.\ntravelers to your tours.\nbuyers to your listings.',
      '[guests] to your *hotel.*\n[bookings] to your *rental.*\n[travelers] to your *tours.*\n[buyers] to your *listings.*',
    ],
    lede: [
      'Since 2009 I have built websites and marketing for hotels, vacation rentals, tours and real estate in Panama. Seventeen years of learning what makes guests book and buyers call.',
      'Since 2009 I have built **websites and marketing** for hotels, vacation rentals, tours and real estate in Panama. __Seventeen years__ of learning what makes guests book and buyers call.',
    ],
    qP: ['Two quick steps. I reply within one business day.', 'Two quick steps. I reply within __one business day__.'],
    sP: ['From a blank page to booked. This is how every project goes.', 'From a **blank page** to **booked**. This is how every project goes.'],
    rH: ['Real numbers,', 'Real [numbers],'],
    rP: [
      'bocasdeltoro.travel, the island travel guide I started in 2010 and grew until I sold it.',
      '**bocasdeltoro.travel**, the island travel guide I started in 2010 and grew until I sold it.',
    ],
    svcH: ['Everything web,', 'Everything [web],'],
    aH: ['Clients come for a website and stay for decades.', 'Clients come for a website and *stay for decades.*'],
    aP: [
      'I am Angie. I work with a small number of businesses for the long run, so I know your site well enough to fix things before you ask.',
      'I am Angie. I work with a **small number of businesses** for the long run, so I know your site well enough to __fix things before you ask__.',
    ],
    pH: ['Clear prices,', 'Clear [prices],'],
    fH: ['Run a hotel, rental or tour?', 'Run a [hotel], rental or tour?'],
    fP: [
      'findable.travel is my program for travel businesses: more direct bookings, fewer commissions, and listings that guests and AI tools recommend.',
      '**findable.travel** is my program for travel businesses: **more direct bookings**, fewer commissions, and listings that guests and AI tools recommend.',
    ],
    eP: [
      'A new site, a fix, a question about Google or AI. Send a message and I will answer myself.',
      'A new site, a fix, a question about Google or AI. Send a message and *I will answer myself.*',
    ],
  },
  es: {
    h1Rotate: [
      'huéspedes a tu hotel.\nreservas a tu alquiler.\nviajeros a tus tours.\ncompradores a tus propiedades.',
      '[huéspedes] a tu *hotel.*\n[reservas] a tu *alquiler.*\n[viajeros] a tus *tours.*\n[compradores] a tus *propiedades.*',
    ],
    lede: [
      'Desde 2009 creo sitios web y marketing para hoteles, alquileres vacacionales, tours y bienes raíces en Panamá. Diecisiete años aprendiendo qué hace que un huésped reserve y un comprador llame.',
      'Desde 2009 creo **sitios web y marketing** para hoteles, alquileres vacacionales, tours y bienes raíces en Panamá. __Diecisiete años__ aprendiendo qué hace que un huésped reserve y un comprador llame.',
    ],
    qP: ['Dos pasos rápidos. Respondo en un día hábil.', 'Dos pasos rápidos. Respondo en __un día hábil__.'],
    sP: ['De una página en blanco a las reservas. Así va cada proyecto.', 'De una **página en blanco** a las **reservas**. Así va cada proyecto.'],
    rH: ['Números reales,', 'Números [reales],'],
    rP: [
      'bocasdeltoro.travel, la guía de viajes de la isla que creé en 2010 y crecí hasta venderla.',
      '**bocasdeltoro.travel**, la guía de viajes de la isla que creé en 2010 y crecí hasta venderla.',
    ],
    svcH: ['Todo para tu web,', 'Todo para tu [web],'],
    aH: ['Los clientes llegan por un sitio web y se quedan por décadas.', 'Los clientes llegan por un sitio web y *se quedan por décadas.*'],
    aP: [
      'Soy Angie. Trabajo con pocos negocios y a largo plazo, así conozco tu sitio lo suficiente para arreglar las cosas antes de que me lo pidas.',
      'Soy Angie. Trabajo con **pocos negocios** y a largo plazo, así conozco tu sitio lo suficiente para __arreglar las cosas antes de que me lo pidas__.',
    ],
    pH: ['Precios claros,', 'Precios [claros],'],
    fH: ['¿Tienes un hotel, alquiler o tour?', '¿Tienes un [hotel], alquiler o tour?'],
    fP: [
      'findable.travel es mi programa para negocios turísticos: más reservas directas, menos comisiones y anuncios que los huéspedes y la IA recomiendan.',
      '**findable.travel** es mi programa para negocios turísticos: **más reservas directas**, menos comisiones y anuncios que los huéspedes y la IA recomiendan.',
    ],
    eP: [
      'Un sitio nuevo, un arreglo, una pregunta sobre Google o la IA. Escríbeme y te respondo yo.',
      'Un sitio nuevo, un arreglo, una pregunta sobre Google o la IA. Escríbeme y *te respondo yo.*',
    ],
  },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    const data: Record<string, string> = {}
    for (const [k, [o, n]] of Object.entries(SWAP[l])) if (home?.[k] === o) data[k] = n
    if (Object.keys(data).length) await payload.updateGlobal({ slug: 'home', locale: l, req, data: data as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
