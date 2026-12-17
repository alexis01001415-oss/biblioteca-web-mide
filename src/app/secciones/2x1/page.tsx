import type { Metadata } from 'next'
import { Promo2x1 } from '../../../../modulos/2x1/Promo2x1'

export const metadata: Metadata = {
  title: '2x1 en el MIDE',
  description: 'Del 19 de diciembre de 2026 al 3 de enero de 2027, presenta tu boleto digital en la entrada del Museo Interactivo de Economía para aplicar el 2x1.',
}

export default function Promo2x1Page() {
  return (
    <main>
      <Promo2x1 />
    </main>
  )
}
