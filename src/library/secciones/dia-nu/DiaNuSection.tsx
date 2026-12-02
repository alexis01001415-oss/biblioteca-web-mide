import type { DiaNuAssets, DiaNuContent } from './content'
import { DiaNuBento } from './DiaNuBento'
import { DiaNuStory } from './DiaNuStory'
import styles from './DiaNuSection.module.css'

type Props = {
  content: DiaNuContent
  assets: DiaNuAssets
  id: string
  headingLevel?: 1 | 2
}

export function DiaNuSection({ content, assets, id, headingLevel = 2 }: Props) {
  const titleId = id + '-titulo'

  return (
    <section className={styles.module} id={id} aria-labelledby={titleId} lang="es-MX">
      <DiaNuStory assets={assets} content={content} titleId={titleId} headingLevel={headingLevel} />
      <DiaNuBento assets={assets} content={content} headingLevel={headingLevel === 1 ? 2 : 3} />
    </section>
  )
}
