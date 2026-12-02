export type DiaNuContent = {
  title: string
  venueLine: string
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
  title: 'Día Nu',
  venueLine: 'en el MIDE',
  intro: 'Explora cómo el dinero y la economía forman parte de las decisiones de todos los días.',
  admission: 'Entrada gratis',
  sponsorNote: 'La entrada va por cuenta de Nu.',
  dateISO: '2026-12-13',
  dateLabel: 'Domingo 13 de diciembre',
  hours: '09:00 a 18:00 h',
  address: 'Tacuba 17, Centro Histórico',
  city: 'Ciudad de México',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=19.4356584%2C-99.1383332',
}

export type DiaNuAssets = {
  lockup: string
  poster: string
  reveal: string
  desktop: { directory: string; frames: number; width: number; height: number }
  mobile: { directory: string; frames: number; width: number; height: number }
}

export function createDiaNuAssets(prefix = ''): DiaNuAssets {
  const media = prefix + '/dia-nu'
  const sequences = media + '/sequences'
  return {
    lockup: media + '/mide-nu.svg',
    poster: sequences + '/poster.webp',
    reveal: sequences + '/reveal.webp',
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
