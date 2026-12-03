import { diaNuDemo, directionsHref, type DiaNuAssets, type DiaNuContent } from './content'
import { DiaNuMapMotion } from './DiaNuMapMotion'
import styles from './DiaNuBento.module.css'

type Props = {
  content: DiaNuContent
  assets: DiaNuAssets
}

export function DiaNuBento({ content, assets }: Props) {
  const artwork = assets.bento?.dateISO === content.dateISO ? assets.bento : undefined
  const location = content.address === diaNuDemo.address ? assets.location : undefined

  return (
    <section className={styles.bento} aria-label="Datos de la visita">
      <div className={styles.grid}>
        <div className={`${styles.card} ${styles.date}`}>
          <div className={styles.cardText}>
            <h3 className={styles.cardTitle}>
              <time dateTime={content.dateISO}>{content.dateLabel}</time>
            </h3>
            <p className={styles.cardBody}>{content.hours}</p>
          </div>
          {artwork && (
            <img
              className={styles.calendar}
              src={artwork.calendar}
              width={1000}
              height={820}
              loading="lazy"
              decoding="async"
              alt=""
            />
          )}
        </div>

        <div className={`${styles.card} ${styles.admission}`}>
          <div className={styles.cardText}>
            <h3 className={styles.cardTitle}>{content.admission}</h3>
            <p className={styles.cardBody}>{content.sponsorNote}</p>
          </div>
          {artwork && (
            <div className={styles.ticketStage}>
              <img
                className={styles.ticket}
                src={artwork.ticket}
                width={843}
                height={404}
                loading="lazy"
                decoding="async"
                alt=""
              />
            </div>
          )}
        </div>

        <DiaNuMapMotion
          key={location?.animation}
          artwork={location}
          href={directionsHref(content.directionsUrl)}
          address={content.address}
          city={content.city}
        />
      </div>
    </section>
  )
}
