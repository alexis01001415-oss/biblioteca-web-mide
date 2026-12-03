'use client'

import { useEffect, useRef } from 'react'
import type { DiaNuAssets, DiaNuContent } from './content'
import { attachSequence } from './sequence'
import styles from './DiaNuSection.module.css'

type Props = {
  assets: DiaNuAssets
  content: DiaNuContent
  titleId: string
}

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric', month: 'long', timeZone: 'UTC',
})

export function DiaNuStory({ assets, content, titleId }: Props) {
  const story = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const date = new Date(content.dateISO + 'T00:00:00Z')
  const dateParts = Number.isNaN(date.getTime()) ? [] : dateFormatter.formatToParts(date)
  const day = dateParts.find((part) => part.type === 'day')?.value
  const month = dateParts.find((part) => part.type === 'month')?.value

  useEffect(() => {
    const section = story.current
    const surface = canvas.current
    if (!section || !surface) return

    const targets = { section, canvas: surface }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = window.matchMedia('(max-width: 767px)')
    const tooShort = window.matchMedia('(max-height: 450px)')
    const preferences = [reduced, mobile, tooShort]
    let detach: (() => void) | undefined

    function configure() {
      detach?.()
      detach = undefined
      if (!reduced.matches && !tooShort.matches) {
        detach = attachSequence({ ...targets, track: mobile.matches ? assets.mobile : assets.desktop })
      }
    }

    configure()
    preferences.forEach((preference) => preference.addEventListener('change', configure))
    return () => {
      detach?.()
      preferences.forEach((preference) => preference.removeEventListener('change', configure))
    }
  }, [assets.desktop, assets.mobile])

  return (
    <div className={styles.story} ref={story}>
      <div className={styles.stage}>
        <div className={styles.stageInner}>
          <div className={styles.chapters}>
            <div className={styles.chapter} data-scene="intro">
              <h2 id={titleId} className={styles.heading}>
                <span className={styles.titleLine}>Día <span className={styles.nuWord}>Nu</span></span>{' '}
                <span className={styles.titleLine}>en el MIDE</span>
              </h2>
              <p className={styles.schedule}>
                <time dateTime={content.dateISO}>{content.dateLabel}</time>,{' '}
                <span className={styles.hours}>de {content.hours}</span>
              </p>
              <p>{content.intro}</p>
              <div className={styles.admissionNote}>
                <strong>{content.admission}</strong>
                <p>{content.sponsorNote}</p>
              </div>
            </div>
            <div className={styles.chapter} data-scene="open">
              <h3 className={styles.sceneTitle}>Descubre alternativas para tu vida cotidiana</h3>
              <div className={styles.activityCopy}>
                <p>En esta ocasión, hallarás detalles sobre cómo funcionan bancos como Nu a través de la dinámica «Pasaporte Financiero».</p>
                <p>Explora el museo y cumple los retos. Podrías ganar un obsequio*.</p>
                <p className={styles.terms}>*Consulta los términos y condiciones el día Nu en el MIDE.</p>
              </div>
            </div>
            <div className={styles.chapter} data-scene="reveal" aria-hidden="true">
              {day && month ? (
                <div className={styles.displayDate}>
                  <span className={styles.day}>{day}</span>
                  <span className={styles.month}>de {month}</span>
                </div>
              ) : <div className={styles.sceneTitle}>{content.dateLabel}</div>}
              <p className={styles.closingAdmission}><strong>{content.admission}</strong> · {content.hours}</p>
            </div>
          </div>
          <div className={styles.stageVisual} aria-hidden="true">
            <div className={styles.art}>
              <img className={styles.storyPoster} src={assets.poster} width={896} height={700} fetchPriority="high" alt="" />
              <img className={styles.revealImage} src={assets.reveal} width={896} height={700} alt="" />
              <canvas ref={canvas} className={styles.canvas} />
            </div>
          </div>
        </div>
        <span className={styles.scrollCue} aria-hidden="true" />
      </div>
    </div>
  )
}
