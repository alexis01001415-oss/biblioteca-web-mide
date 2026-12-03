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
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=19.4356584%2C-99.1383332',
}

export type DiaNuLocationArtwork = {
  animation: string
  poster: string
}

export type DiaNuAssets = {
  poster: string
  reveal: string
  bento?: { dateISO: string; calendar: string; ticket: string }
  location?: DiaNuLocationArtwork
  desktop: { directory: string; frames: number; width: number; height: number }
  mobile: { directory: string; frames: number; width: number; height: number }
}

export function createDiaNuAssets(prefix = ''): DiaNuAssets {
  const media = prefix + '/modulos/dia-nu'
  const sequences = media + '/sequences'
  return {
    poster: sequences + '/poster.webp',
    reveal: sequences + '/reveal.webp',
    bento: {
      dateISO: diaNuDemo.dateISO,
      calendar: media + '/calendario-hoja-blanca.webp',
      ticket: media + '/boleto.webp',
    },
    location: {
      animation: media + '/tacuba-allende-lottie.json',
      poster: media + '/tacuba-allende-poster.webp',
    },
    desktop: { directory: sequences + '/desktop', frames: 72, width: 896, height: 700 },
    mobile: { directory: sequences + '/mobile', frames: 36, width: 640, height: 500 },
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
