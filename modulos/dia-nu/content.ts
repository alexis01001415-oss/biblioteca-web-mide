export type DiaNuContent = {
  intro: string
  admission: string
  sponsorNote: string
  dateISO: string
  dateLabel: string
  hours: string
  address: string
  city: string
  directionsUrl: string
}

export const diaNuDemo: DiaNuContent = {
  intro: 'La economía también se construye con tus decisiones en la vida cotidiana. Nu y el MIDE te invitan a descubrir cómo.',
  admission: 'Entrada gratis',
  sponsorNote: 'La entrada va por cuenta de Nu.',
  dateISO: '2026-12-13',
  dateLabel: 'Domingo 13 de diciembre',
  hours: '9:00 a 18:00 h',
  address: 'Tacuba 17, Centro Histórico',
  city: 'Ciudad de México',
  directionsUrl: 'https://www.google.com/maps/place/MIDE,+Museo+Interactivo+de+Econom%C3%ADa/@19.4354735,-99.1380609,19.09z/data=!4m6!3m5!1s0x85d1f92cf20ea183:0x2cf06c7f4a8f31ff!8m2!3d19.4355494!4d-99.138346!16s%2Fm%2F0bbvl9j?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D',
}

export type DiaNuLocationArtwork = {
  animation: string
  poster: string
}

type DiaNuSequence = {
  directory: string
  frames: number
  width: number
  height: number
  revision?: string
}

export type DiaNuAssets = {
  poster: string
  reveal: string
  bento?: { dateISO: string; calendar: string; ticket: string }
  location?: DiaNuLocationArtwork
  desktop: DiaNuSequence
  mobile: DiaNuSequence
}

export function createDiaNuAssets(prefix = ''): DiaNuAssets {
  const media = prefix + '/modulos/dia-nu'
  const sequences = media + '/sequences'
  const revision = 'boleto-v7'
  return {
    poster: sequences + '/poster.webp',
    reveal: sequences + '/reveal.webp?v=' + revision,
    bento: {
      dateISO: diaNuDemo.dateISO,
      calendar: media + '/calendario-hoja-blanca.webp',
      ticket: media + '/boleto.webp?v=' + revision,
    },
    location: {
      animation: media + '/tacuba-allende-nu-lottie.json',
      poster: media + '/tacuba-allende-nu-poster.webp',
    },
    desktop: { directory: sequences + '/desktop', frames: 72, width: 896, height: 700, revision },
    mobile: { directory: sequences + '/mobile', frames: 36, width: 640, height: 500, revision },
  }
}

export const diaNuAssets = createDiaNuAssets()


export function directionsHref(value: string) {
  try {
    const url = new URL(value)
    if (url.protocol === 'https:') return url.href
  } catch {
    // Fall back to the museum's visit page for incomplete drafts.
  }
  return 'https://www.mide.org.mx/ven-al-mide'
}
