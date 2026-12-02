'use client'

import { useEffect, useRef } from 'react'
import type { DiaNuAssets, DiaNuContent } from './content'
import { attachSequence } from './sequence'
import styles from './DiaNuSection.module.css'

type Props = {
  assets: DiaNuAssets
  content: DiaNuContent
  titleId: string
  headingLevel: 1 | 2
}

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric', month: 'long', timeZone: 'UTC',
})

export function DiaNuStory({ assets, content, titleId, headingLevel }: Props) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'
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
          <div className={styles.mast}>
            <img src={assets.lockup} width={146} height={36} alt="Nu y MIDE" />
          </div>
          <div className={styles.chapters}>
            <div className={styles.chapter} data-scene="intro">
              <Heading id={titleId} className={styles.heading}>
                <span>{content.title}</span>
                <span className={styles.venueLine}>{content.venueLine}</span>
              </Heading>
              <p className={styles.intro}>
                <time dateTime={content.dateISO}>{content.dateLabel}</time>,{' '}<span className={styles.hours}>de {content.hours}</span>. {content.intro}
              </p>
            </div>
            <div className={styles.chapter} data-scene="open" aria-hidden="true">
              <p className={styles.sceneTitle}>La curiosidad<br />abre puertas.</p>
              <p>Nu y el MIDE se unen para acercar la educación financiera a niñas, niños, jóvenes y sus familias.</p>
            </div>
            <div className={styles.chapter} data-scene="reveal" aria-hidden="true">
              {day && month ? (
                <p className={styles.displayDate}>
                  <span className={styles.day}>{day}</span>
                  <span className={styles.month}>de {month}</span>
                </p>
              ) : <p className={styles.sceneTitle}>{content.dateLabel}</p>}
              <p><strong>{content.admission}</strong> · {content.hours}</p>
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
      </div>
    </div>
  )
}
