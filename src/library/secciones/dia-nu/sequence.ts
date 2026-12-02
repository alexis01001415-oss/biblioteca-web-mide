import type { DiaNuAssets } from './content'

type SequenceOptions = {
  section: HTMLElement
  canvas: HTMLCanvasElement
  track: DiaNuAssets['desktop']
}

const chapterStops = [0, 0.25, 0.73]
const maxInFlight = 4
const maxDecoded = 26

const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function attachSequence({ section, canvas, track }: SequenceOptions) {
  const stage = section.firstElementChild
  const context = canvas.getContext('2d')
  if (!stage || !context || track.frames < 2 || !('IntersectionObserver' in window)) return

  const last = track.frames - 1
  const ready = new Map<number, HTMLImageElement>()
  const pending = new Map<number, HTMLImageElement>()
  const failed = new Set<number>()
  const keyframes = chapterStops.map((stop) => Math.round(stop * last)).concat(last)
  let enabled = true
  let near = false
  let raf = 0
  let target = 0
  let drawn = -1
  let direction = 1
  let previousChapter = -1

  canvas.width = track.width
  canvas.height = track.height
  section.dataset.sequence = 'on'

  function requestFrame(index: number) {
    const photo = new Image()
    pending.set(index, photo)
    photo.decoding = 'async'
    photo.onload = async () => {
      await photo.decode().catch(() => undefined)
      pending.delete(index)
      if (!enabled) return
      ready.set(index, photo)
      draw()
      fillQueue()
    }
    photo.onerror = () => {
      pending.delete(index)
      failed.add(index)
      fillQueue()
    }
    photo.src = track.directory + '/frame-' + String(index).padStart(3, '0') + '.webp'
  }

  function fillQueue() {
    if (!enabled || !near) return
    const candidates = [target, target + direction, target + direction * 2, target - direction, target - direction * 2]
    for (let distance = 3; distance <= 9; distance++) {
      candidates.push(target + distance * direction, target - distance * direction)
    }
    candidates.push(...keyframes)
    if (ready.size === 0 && pending.size === 0 && candidates.every(
      (index) => index < 0 || index > last || failed.has(index),
    )) {
      detach()
      return
    }
    for (const index of candidates) {
      if (pending.size >= maxInFlight) break
      if (index >= 0 && index <= last && !ready.has(index) && !pending.has(index) && !failed.has(index)) {
        requestFrame(index)
      }
    }

    if (ready.size > maxDecoded) {
      const evictable = [...ready.keys()]
        .filter((index) => !candidates.includes(index))
        .sort((a, b) => Math.abs(b - target) - Math.abs(a - target))
      for (const index of evictable.slice(0, ready.size - maxDecoded)) ready.delete(index)
    }
  }

  function draw() {
    if (!near || !context) return
    let nearest = -1
    for (const index of ready.keys()) {
      if (nearest === -1 || Math.abs(index - target) < Math.abs(nearest - target)) nearest = index
    }
    const frame = ready.get(nearest)
    if (!frame || nearest === drawn) return
    context.clearRect(0, 0, track.width, track.height)
    context.drawImage(frame, 0, 0)
    section.dataset.frameReady = 'true'
    drawn = nearest
  }

  function update() {
    raf = 0
    if (!near || !stage) return
    const rect = section.getBoundingClientRect()
    const stageHeight = stage.getBoundingClientRect().height
    const stickyTop = Number.parseFloat(getComputedStyle(stage).top) || 0
    const available = rect.height - stageHeight
    const position = clamp((stickyTop - rect.top) / Math.max(available, 1))
    const progress = clamp((position - 0.06) / 0.87)
    const next = Math.round(progress * last)
    if (next !== target) direction = Math.sign(next - target)
    target = next

    const chapter = progress < chapterStops[1] ? 0 : progress < chapterStops[2] ? 1 : 2
    if (chapter !== previousChapter) {
      section.dataset.chapter = String(chapter)
      previousChapter = chapter
    }
    section.style.setProperty('--scene-progress', String(progress))
    draw()
    fillQueue()
  }

  function schedule() {
    if (near && !raf) raf = requestAnimationFrame(update)
  }

  const observer = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting
    schedule()
  }, { rootMargin: '0px 0px -80px 0px' })

  observer.observe(section)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })

  function detach() {
    if (!enabled) return
    enabled = false
    observer.disconnect()
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    cancelAnimationFrame(raf)
    pending.forEach((photo) => {
      photo.onload = null
      photo.onerror = null
      photo.removeAttribute('src')
    })
    pending.clear()
    ready.clear()
    context?.clearRect(0, 0, track.width, track.height)
    section.style.removeProperty('--scene-progress')
    delete section.dataset.sequence
    delete section.dataset.frameReady
    delete section.dataset.chapter
  }

  return detach
}
