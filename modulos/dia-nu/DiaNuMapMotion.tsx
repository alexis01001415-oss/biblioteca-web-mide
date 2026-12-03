'use client'

import { useEffect, useRef, useState } from 'react'
import type { AnimationItem } from 'lottie-web'
import type { DiaNuLocationArtwork } from './content'
import bento from './DiaNuBento.module.css'
import styles from './DiaNuMapMotion.module.css'

type Props = {
  artwork?: DiaNuLocationArtwork
  href: string
  address: string
  city: string
}

export function DiaNuMapMotion({ artwork, href, address, city }: Props) {
  const graphic = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLDivElement>(null)
  const animation = useRef<AnimationItem | null>(null)
  const manuallyPaused = useRef(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const animationPath = artwork?.animation

  useEffect(() => {
    const area = graphic.current
    const container = player.current
    const path = animationPath
    if (!path || !area || !container) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = !('IntersectionObserver' in window)
    let requested = false
    let disposed = false

    function updatePlayback() {
      if (visible && !document.hidden && !motion.matches && !manuallyPaused.current) {
        animation.current?.play()
      } else {
        animation.current?.pause()
      }
    }

    const loadAnimation = () => {
      if (!visible || document.hidden || motion.matches || requested) return
      requested = true

      import('lottie-web/build/player/lottie_light').then(({ default: lottie }) => {
        if (disposed) return
        if (motion.matches) {
          requested = false
          return
        }

        const item = lottie.loadAnimation({
          container,
          renderer: 'svg',
          loop: true,
          autoplay: false,
          path,
        })
        animation.current = item
        item.addEventListener('DOMLoaded', () => {
          setReady(true)
          updatePlayback()
        })
        item.addEventListener('data_failed', () => {
          item.destroy()
          animation.current = null
          setReady(false)
        })
      }).catch(() => {
        if (!disposed) setReady(false)
      })
    }

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.intersectionRatio >= .2
          loadAnimation()
          updatePlayback()
        }, { threshold: .2 })
      : undefined

    function handleMotionPreference() {
      if (motion.matches && animation.current) {
        animation.current.destroy()
        animation.current = null
        requested = false
        setReady(false)
      }
      loadAnimation()
      updatePlayback()
    }

    function handleVisibility() {
      loadAnimation()
      updatePlayback()
    }

    observer?.observe(area)
    motion.addEventListener('change', handleMotionPreference)
    document.addEventListener('visibilitychange', handleVisibility)
    loadAnimation()

    return () => {
      disposed = true
      observer?.disconnect()
      motion.removeEventListener('change', handleMotionPreference)
      document.removeEventListener('visibilitychange', handleVisibility)
      animation.current?.destroy()
      animation.current = null
    }
  }, [animationPath])

  function togglePlayback() {
    const item = animation.current
    if (!item) return
    const nextPaused = !manuallyPaused.current
    manuallyPaused.current = nextPaused
    setPaused(nextPaused)
    if (nextPaused) item.pause()
    else item.play()
  }

  return (
    <div className={bento.locationShell}>
      <a
        className={`${bento.card} ${bento.location}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${address}, ${city}. Ver en el mapa en una pestaña nueva`}
      >
        <div className={bento.cardText}>
          <h3 className={bento.cardTitle}>{address}</h3>
          <p className={bento.cardBody}>{city}</p>
        </div>
        <div className={bento.locationFill} aria-hidden="true">
          <div className={bento.cardText}>
            <span className={bento.cardTitle}>{address}</span>
            <span className={bento.cardBody}>{city}</span>
          </div>
        </div>
        {artwork && (
          <div ref={graphic} className={styles.graphic} data-ready={ready} aria-hidden="true">
            <img
              className={styles.poster}
              src={artwork.poster}
              width={380}
              height={174}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <div ref={player} className={styles.player} />
          </div>
        )}
      </a>
      {artwork && ready && (
        <button
          type="button"
          className={styles.playback}
          aria-label={paused ? 'Reanudar animación del mapa' : 'Pausar animación del mapa'}
          onClick={togglePlayback}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            {paused ? (
              <path d="M5 2.8 13 8l-8 5.2z" fill="currentColor" />
            ) : (
              <path d="M5.5 3.5v9m5-9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      )}
    </div>
  )
}
