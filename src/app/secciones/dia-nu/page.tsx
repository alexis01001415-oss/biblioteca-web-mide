import type { Metadata } from 'next'
import { DiaNuSection } from '../../../library/secciones/dia-nu/DiaNuSection'
import { createDiaNuAssets, diaNuDemo } from '../../../library/secciones/dia-nu/content'

export const metadata: Metadata = {
  title: 'Día Nu en el MIDE',
  description: 'Prototipo de Día Nu en el MIDE, una colaboración para acercar la educación financiera.'
}

export default function DiaNuPage() {
  const assets = createDiaNuAssets(process.env.NEXT_PUBLIC_BASE_PATH)
  return (
    <main>
      <DiaNuSection id="dia-nu" content={diaNuDemo} assets={assets} headingLevel={1} />
    </main>
  )
}
