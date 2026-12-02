import { directionsHref, type DiaNuAssets, type DiaNuContent } from './content'
import styles from './DiaNuBento.module.css'

type Props = {
  content: DiaNuContent
  assets: DiaNuAssets
  headingLevel?: 2 | 3
}

export function DiaNuBento({ content, assets, headingLevel = 2 }: Props) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const CardHeading = headingLevel === 2 ? 'h3' : 'h4'

  return (
    <section className={styles.bento} aria-label="Datos de la visita">
      <div className={styles.grid}>
        <div className={styles.date}>
          <div className={styles.dateText}>
            <Heading className={styles.dateTitle}>
              <time dateTime={content.dateISO}>{content.dateLabel}</time>
            </Heading>
            <p className={styles.hours}>{content.hours}</p>
          </div>
          <img
            className={styles.render}
            src={assets.reveal}
            width={896}
            height={700}
            loading="lazy"
            decoding="async"
            alt=""
          />
        </div>

        <div className={styles.admission}>
          <img className={styles.lockup} src={assets.lockup} width={146} height={36} alt="Nu y MIDE" loading="lazy" />
          <div className={styles.cardText}>
            <CardHeading>{content.admission}</CardHeading>
            <p>{content.sponsorNote}</p>
          </div>
        </div>

        <div className={styles.location}>
          <div className={styles.cardText}>
            <CardHeading>{content.address}</CardHeading>
            <p>{content.city}</p>
          </div>
          <a className={styles.mapLink} href={directionsHref(content.directionsUrl)}>Cómo llegar</a>
        </div>
      </div>
    </section>
  )
}
