import { directionsHref, type DiaNuAssets, type DiaNuContent } from './content'
import { DiaNuMapMotion } from './DiaNuMapMotion'
import styles from './DiaNuBento.module.css'

type Props = {
  content: DiaNuContent
  assets: DiaNuAssets
}

export function DiaNuBento({ content, assets }: Props) {
  const artwork = assets.bento?.dateISO === content.dateISO ? assets.bento : undefined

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
              width={864}
              height={864}
              loading="lazy"
              decoding="async"
              alt=""
            />
          )}
        </div>

        <div className={`${styles.card} ${styles.admission}`}>
          <div className={artwork ? styles.visuallyHidden : styles.cardText}>
            <h3 className={styles.cardTitle}>{content.admission}</h3>
            <p className={styles.cardBody}>{content.sponsorNote}</p>
          </div>
          {artwork && (
            <img
              className={styles.ticket}
              src={artwork.ticket}
              width={843}
              height={404}
              loading="lazy"
              decoding="async"
              alt=""
            />
          )}
        </div>

        <a
          className={`${styles.card} ${styles.location}`}
          href={directionsHref(content.directionsUrl)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${content.address}, ${content.city}. Ver en el mapa en una pestaña nueva`}
        >
          <div className={styles.cardText}>
            <h3 className={styles.cardTitle}>{content.address}</h3>
            <p className={styles.cardBody}>{content.city}</p>
          </div>
          <div className={styles.locationFill} aria-hidden="true">
            <div className={styles.cardText}>
              <span className={styles.cardTitle}>{content.address}</span>
              <span className={styles.cardBody}>{content.city}</span>
            </div>
          </div>
          <div className={styles.locationMotion}>
            <DiaNuMapMotion />
          </div>
        </a>
      </div>
    </section>
  )
}
