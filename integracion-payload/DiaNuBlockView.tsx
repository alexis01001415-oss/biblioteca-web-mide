import type { DiaNuBlock } from '@/payload-types'
import { DiaNuSection } from '@/components/dia-nu/DiaNuSection'
import { diaNuAssets, diaNuDemo } from '@/components/dia-nu/content'

export function DiaNuBlockView({ block, index }: { block: DiaNuBlock; index: number }) {
  const date = new Date(block.dateISO + 'T00:00:00Z')
  const dateISO = Number.isNaN(date.getTime()) ? diaNuDemo.dateISO : block.dateISO
  const label = new Intl.DateTimeFormat('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC',
  }).format(new Date(dateISO + 'T00:00:00Z'))
  const dateLabel = label.charAt(0).toLocaleUpperCase('es-MX') + label.slice(1)
  return (
    <DiaNuSection
      id={'dia-nu-' + index}
      assets={diaNuAssets}
      content={{
        title: block.title,
        venueLine: block.venueLine,
        intro: block.intro,
        admission: block.admission,
        sponsorNote: block.sponsorNote,
        dateISO,
        dateLabel,
        hours: block.hours,
        address: block.address,
        city: block.city,
        directionsUrl: block.directionsUrl,
      }}
    />
  )
}
