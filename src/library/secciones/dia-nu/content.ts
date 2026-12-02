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
  intro: 'Ven al MIDE con entrada gratis.',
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

export const diaNuAssets: DiaNuAssets = {
  lockup: '/dia-nu/mide-nu.svg',
  poster: '/dia-nu/sequences/poster.webp',
  reveal: '/dia-nu/sequences/reveal.webp',
  desktop: { directory: '/dia-nu/sequences/desktop', frames: 72, width: 896, height: 700 },
  mobile: { directory: '/dia-nu/sequences/mobile', frames: 36, width: 640, height: 500 },
}

export function directionsHref(value: string) {
  try {
    const url = new URL(value)
    if (url.protocol === 'https:') return url.href
  } catch {
    // Fall back to the museum's visit page for incomplete drafts.
  }
  return 'https://www.mide.org.mx/ven-al-mide'
}
