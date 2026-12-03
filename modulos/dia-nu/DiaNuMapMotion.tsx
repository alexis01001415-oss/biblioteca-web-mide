'use client'

import { useEffect, useRef } from 'react'
import styles from './DiaNuMapMotion.module.css'

// Both outlines share the same Bézier segments so the silhouette interpolates.
const boxOutline = 'M -41 -14 C -30 -19 -15 -25 -2 -31 C -1 -32 1 -32 3 -31 C 17 -25 30 -19 41 -14 C 42 -1 42 14 42 21 C 27 28 13 34 0 41 C -15 34 -28 28 -42 21 C -42 12 -42 -1 -41 -14 Z'
const pinOutline = 'M -25 -10 C -25 -24 -14 -35 -2 -36 C -1 -36 1 -36 3 -36 C 18 -35 26 -24 26 -10 C 26 3 17 14 13 20 C 8 27 4 33 0 40 C -5 32 -9 27 -14 20 C -21 11 -25 1 -25 -10 Z'

export function DiaNuMapMotion() {
  const graphic = useRef<SVGSVGElement>(null)
  const morph = useRef<SVGAnimationElement>(null)

  useEffect(() => {
    const svg = graphic.current
    const animation = morph.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!svg || !animation || typeof animation.beginElement !== 'function' ||
      preference.matches || !('IntersectionObserver' in window)) return

    const visibleRatio = .45
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < visibleRatio || preference.matches) return
      svg.dataset.motion = 'playing'
      animation.beginElement()
      observer.disconnect()
    }, { threshold: visibleRatio })

    function reduceMotion(event: MediaQueryListEvent) {
      if (!event.matches) return
      if (svg?.dataset.motion === 'playing') animation?.endElement()
      svg?.removeAttribute('data-motion')
      observer.disconnect()
    }

    observer.observe(svg)
    preference.addEventListener('change', reduceMotion)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', reduceMotion)
    }
  }, [])

  return (
    <svg
      ref={graphic}
      className={styles.graphic}
      viewBox="0 0 380 174"
      width="380"
      height="174"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="380" height="174" fill="#F8EED9" />

      <g className={styles.map}>
        {/* An original schematic of the blocks surrounding Tacuba and Bolívar. */}
        <path fill="#EADDF0" d="M0 0H62L57 33 0 37ZM78 0H179L176 32 69 34ZM196 0H256L250 30 191 32ZM271 0H324L322 27 265 29ZM339 0H380V25L333 27Z" />
        <path fill="#EFDFD1" d="M0 52L56 48 53 87 0 90ZM76 48L170 45 166 86 70 88ZM185 45L248 43 244 84 178 85ZM265 43L321 41 317 83 260 84ZM338 41L380 39V81L333 82Z" />
        <path fill="#EADDF0" d="M0 104L50 103 48 137 0 141ZM68 103L163 101 158 136 63 138ZM180 100L243 99 239 133 175 136ZM258 99L314 97 310 130 253 132ZM331 96L380 95V128L327 130Z" />
        <path fill="#EFDFD1" d="M0 155L45 152 43 174H0ZM62 152L156 149 154 174H58ZM174 148L236 146 232 174H170ZM252 146L308 143 304 174H248ZM325 144L380 141V174H320Z" />

        <g fill="#FFF8E9">
          <path d="M0 37L380 25V39L0 52Z" />
          <path d="M0 90L380 81V95L0 104Z" />
          <path d="M0 141L380 128V141L0 155Z" />
          <path d="M62 0H78L58 174H43Z" />
          <path d="M179 0H196L170 174H154Z" />
          <path d="M256 0H271L248 174H232Z" />
          <path d="M324 0H339L320 174H304Z" />
        </g>

        <g fill="#D5BDD9">
          <path d="M90 57L113 56 110 81 87 82Z" />
          <path d="M119 56L143 55 140 80 116 81Z" />
          <path d="M149 55L161 54 159 79 146 80Z" />
          <path d="M275 51L290 50 287 74 272 75Z" />
          <path d="M296 50L312 49 310 74 293 74Z" />
          <path d="M194 108L211 107 208 125 191 126Z" />
          <path d="M221 107H234L231 124 219 125Z" />
        </g>

        <path className={styles.museumBlock} d="M199 50L243 48 239 84 194 85Z" fill="#D9C3E4" />

        <g fill="#54366E" className={styles.streetLabels}>
          <text x="81" y="43" transform="rotate(-1.8 81 43)">Donceles</text>
          <text x="21" y="100" transform="rotate(-1.4 21 100)">Tacuba</text>
          <text x="91" y="148" transform="rotate(-1.8 91 148)">5 de Mayo</text>
          <text x="246" y="167" transform="rotate(-82 246 167)">Bolívar</text>
        </g>

        <g className={styles.stopLabel}>
          <rect x="278" y="116" width="82" height="24" rx="12" fill="#FFF8E9" />
          <circle cx="291" cy="128" r="6" fill="#644292" />
          <text x="291" y="130.6" textAnchor="middle" fill="#FFF8E9" className={styles.metroSymbol}>M</text>
          <text x="303" y="132" fill="#54366E">Allende</text>
        </g>

        <path className={styles.route} d="M321 93L269 94Q260 94 253 96L225 97" pathLength="1" />
        <circle cx="321" cy="93" r="4" fill="#644292" stroke="#FFF8E9" strokeWidth="1.5" />
        <ellipse className={styles.arrival} cx="225" cy="97" rx="17" ry="6" fill="none" stroke="#644292" strokeWidth="1.5" />

        <g className={styles.destination}>
          <rect x="253" y="49" width="55" height="24" rx="12" fill="#4C2D73" />
          <text x="280.5" y="65" textAnchor="middle" fill="#FFF8E9">MIDE</text>
        </g>
      </g>

      <g transform="translate(225 68)">
        <g className={styles.object}>
          <path d={pinOutline} fill="#644292">
            <animate
              ref={morph}
              attributeName="d"
              begin="indefinite"
              dur="1.12s"
              values={`${boxOutline};${boxOutline};${pinOutline}`}
              keyTimes="0;.36;1"
              keySplines="0 0 1 1;.32 0 .25 1"
              calcMode="spline"
            />
          </path>
          <g className={styles.boxFaces}>
            <path d="M-41-14-2-31Q1-32 3-31L41-14 0 5Z" fill="#9167AE" />
            <path d="M0 5 41-14 42 21 0 41Z" fill="#4D3077" />
            <path d="M-24-22 18-3 25-6-17-25Z" fill="#DDC7E8" />
            <path d="M18-3 25-6 25 8 18 11Z" fill="#B99AD0" />
            <path d="M-24 14-11 20M-24 19-14 24" fill="none" stroke="#C9AEDB" strokeWidth="1.75" strokeLinecap="round" />
          </g>
          <circle className={styles.pinCenter} cx="0" cy="-11" r="8.5" fill="#FFF8E9" />
        </g>
      </g>
    </svg>
  )
}
