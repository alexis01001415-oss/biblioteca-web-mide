import type { Metadata } from 'next'
import Link from 'next/link'
import { libraryEntries } from '../library/catalog'
import { publicAssetPath } from '../library/asset-path'
import styles from './catalog.module.css'

export const metadata: Metadata = {
  title: 'Biblioteca web MIDE',
  description: 'Catálogo de componentes, secciones y páginas del Museo Interactivo de Economía.',
}

export default function LibraryPage() {
  return (
    <main className={styles.library}>
      <header className={styles.masthead}>
        <img src={publicAssetPath('/dia-nu/mide.svg')} alt="Museo Interactivo de Economía" width={104} height={32} />
      </header>

      <div className={styles.intro}>
        <h1>Biblioteca web</h1>
        <p>Componentes, secciones y páginas para diseñar y revisar experiencias digitales del MIDE.</p>
      </div>

      <section className={styles.catalog} aria-labelledby="catalogo">
        <h2 id="catalogo">Catálogo</h2>
        <ul className={styles.entries}>
          {libraryEntries.map((entry) => (
            <li key={entry.slug}>
              <article className={styles.entry}>
                <div className={styles.preview}>
                  <img
                    src={entry.preview.src}
                    width={entry.preview.width}
                    height={entry.preview.height}
                    alt=""
                  />
                </div>
                <div className={styles.entryCopy}>
                  <p className={styles.kind}>{entry.kind}</p>
                  <h3>{entry.title}</h3>
                  <p className={styles.description}>{entry.description}</p>
                  <Link className={styles.entryLink} href={entry.href} aria-label={`Ver sección: ${entry.title}`}>
                    Ver sección
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
