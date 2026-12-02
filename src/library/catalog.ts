import { publicAssetPath } from './asset-path'

export type LibraryEntry = {
  slug: string
  href: string
  kind: 'Componente' | 'Sección' | 'Página'
  title: string
  description: string
  preview: { src: string; width: number; height: number }
}

export const libraryEntries: readonly LibraryEntry[] = [
  {
    slug: 'dia-nu',
    href: '/secciones/dia-nu/',
    kind: 'Sección',
    title: 'Día Nu en el MIDE',
    description: 'Una caja se abre al desplazarte y revela el boleto del Día Nu. La secuencia enlaza animación 3D, tipografía y los datos de la visita.',
    preview: { src: publicAssetPath('/dia-nu/sequences/reveal.webp'), width: 896, height: 700 },
  },
]
