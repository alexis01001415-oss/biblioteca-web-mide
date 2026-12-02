import type { Metadata } from 'next'
import { DiaNuSection } from '../../../library/secciones/dia-nu/DiaNuSection'
import { diaNuAssets, diaNuDemo } from '../../../library/secciones/dia-nu/content'

export const metadata: Metadata = {
  title: 'Día Nu en el MIDE',
  description: 'Domingo 13 de diciembre, de 09:00 a 18:00 h. La entrada va por cuenta de Nu.',
}

export default function DiaNuPage() {
  return (
    <main>
      <DiaNuSection id="dia-nu" content={diaNuDemo} assets={diaNuAssets} headingLevel={1} />
    </main>
  )
}
