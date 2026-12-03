import { publicAssetPath } from './asset-path'

type LibraryModule = {
  slug: string
  title: string
  folderUrl: string
  downloadUrl: string
}

type LibraryPage = {
  slug: string
  title: string
  href: string
  modules: readonly LibraryModule[]
}

const repository = 'https://github.com/alexis01001415-oss/biblioteca-web-mide'

export const libraryPages: readonly LibraryPage[] = [
  {
    slug: 'dia-nu',
    title: 'Día Nu en el MIDE',
    href: '/secciones/dia-nu/',
    modules: [
      {
        slug: 'dia-nu',
        title: 'Día Nu',
        folderUrl: repository + '/tree/main/modulos/dia-nu',
        downloadUrl: publicAssetPath('/descargas/dia-nu.zip'),
      },
    ],
  },
]
