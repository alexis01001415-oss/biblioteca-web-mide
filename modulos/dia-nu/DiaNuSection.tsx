import { directionsHref, type DiaNuAssets, type DiaNuContent } from './content'
import { DiaNuStory } from './DiaNuStory'
import styles from './DiaNuSection.module.css'

type Props = {
  content: DiaNuContent
  assets: DiaNuAssets
  id: string
}

export function DiaNuSection({ content, assets, id }: Props) {
  const titleId = id + '-titulo'

  return (
    <section className={styles.module} id={id} aria-labelledby={titleId} lang="es-MX">
      <DiaNuStory assets={assets} content={content} titleId={titleId} />
      <div className={styles.visitAddress}>
        <a
          href={directionsHref(content.directionsUrl)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${content.address}, ${content.city}. Ver en el mapa en una pestaña nueva`}
        >
          <span>{content.address}</span>
          <span>{content.city}</span>
        </a>
      </div>
    </section>
  )
}
