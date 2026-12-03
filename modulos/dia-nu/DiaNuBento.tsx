import { directionsHref, type DiaNuAssets, type DiaNuContent } from './content'
import styles from './DiaNuBento.module.css'

type Props = {
  content: DiaNuContent
  assets: DiaNuAssets
}

export function DiaNuBento({ content, assets }: Props) {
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

        <div className={`${styles.card} ${styles.admission}`}>
          <div className={styles.cardText}>
            <h3 className={styles.cardTitle}>{content.admission}</h3>
            <p className={styles.cardBody}>{content.sponsorNote}</p>
          </div>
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
        </a>
      </div>
    </section>
  )
}
