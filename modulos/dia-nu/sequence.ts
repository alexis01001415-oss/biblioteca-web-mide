import type { DiaNuAssets } from './content'

type SequenceOptions = {
  section: HTMLElement
  canvas: HTMLCanvasElement
  track: DiaNuAssets['desktop']
}

const chapterStops = [0, 0.25, 0.73]
const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function attachSequence({ section, canvas, track }: SequenceOptions) {
  const stage = section.firstElementChild
  const context = canvas.getContext('2d')
  if (!(stage instanceof HTMLElement) || !context || track.frames < 2 || !('IntersectionObserver' in window)) {
    section.dataset.sequence = 'static'
    return () => { delete section.dataset.sequence }
  }

  const surface = context
  const stickyStage = stage
  const last = track.frames - 1
  const mobileTrack = track.width <= 640
  const revisionQuery = track.revision ? '?v=' + encodeURIComponent(track.revision) : ''
  const maxInFlight = mobileTrack ? 3 : 4
  const maxDecoded = mobileTrack ? 16 : 24
  const forwardWindow = mobileTrack ? 6 : 9
  const ready = new Map<number, HTMLImageElement>()
  const pending = new Map<number, HTMLImageElement>()
  const failed = new Set<number>()
  let enabled = true
  let near = false
  let raf = 0
  let target = 0
  let drawn = -1
  let direction = 1
  let previousChapter = -1
  let progress = -1
  let framesUnavailable = false
  let geometryDirty = true
  let positionDirty = true
  let travel = 1
  let stickyTop = 0

  canvas.width = track.width
  canvas.height = track.height
  section.dataset.sequence = 'on'

  function requestFrame(index: number) {
    const photo = new Image()
    pending.set(index, photo)
    photo.decoding = 'async'
    if (index === target) photo.fetchPriority = 'high'
    photo.src = track.directory + '/frame-' + String(index).padStart(3, '0') + '.webp' + revisionQuery

    // Publish decoded frames to the next animation tick instead of drawing per request.
    void photo.decode().then(() => {
      if (!pending.delete(index) || !enabled) return
      ready.set(index, photo)
      schedule()
    }, () => {
      if (!pending.delete(index) || !enabled) return
      failed.add(index)
      schedule()
    })
  }

  function fillQueue() {
    if (framesUnavailable) return
    const candidates = [target]
    for (let distance = 1; distance <= forwardWindow; distance += 1) {
      candidates.push(target + distance * direction)
    }
    for (let distance = 1; distance <= 4; distance += 1) {
      candidates.push(target - distance * direction)
    }

    if (ready.size > maxDecoded) {
      const evictable = [...ready.keys()]
        .filter((index) => !candidates.includes(index))
        .sort((a, b) => Math.abs(b - target) - Math.abs(a - target))
      for (const index of evictable.slice(0, ready.size - maxDecoded)) ready.delete(index)
    }

    for (const index of candidates) {
      // Keep one slot free for user-driven seeks while the surrounding frames load.
      const limit = index === target ? maxInFlight : maxInFlight - 1
      if (pending.size < limit &&
        index >= 0 && index <= last && !ready.has(index) && !pending.has(index) && !failed.has(index)) {
        requestFrame(index)
      }
    }

    if (ready.size === 0 && pending.size === 0) {
      // Keep the scroll chapters available using the built-in stills.
      framesUnavailable = true
      section.dataset.frameFailed = 'true'
    }
  }

  function draw() {
    let nearest = -1
    for (const index of ready.keys()) {
      // During loading, keep a previous pose on screen until a closer pose is ready.
      if ((target - index) * direction >= 0 &&
        (nearest === -1 || Math.abs(index - target) < Math.abs(nearest - target))) {
        nearest = index
      }
    }

    const frame = ready.get(nearest)
    if (!frame || nearest === drawn) return
    surface.clearRect(0, 0, track.width, track.height)
    surface.drawImage(frame, 0, 0)
    if (drawn < 0) section.dataset.frameReady = 'true'
    drawn = nearest
  }

  function syncPosition() {
    if (geometryDirty) {
      const sectionHeight = section.getBoundingClientRect().height
      const stageHeight = stickyStage.getBoundingClientRect().height
      travel = Math.max(sectionHeight - stageHeight, 1)
      stickyTop = Number.parseFloat(getComputedStyle(stickyStage).top) || 0
      geometryDirty = false
    }

    const position = clamp((stickyTop - section.getBoundingClientRect().top) / travel)
    const nextProgress = clamp((position - 0.06) / 0.87)
    if (nextProgress === progress) return
    progress = nextProgress

    const next = Math.round(progress * last)
    if (next !== target) direction = Math.sign(next - target)
    target = next

    const chapter = progress < chapterStops[1] ? 0 : progress < chapterStops[2] ? 1 : 2
    if (chapter !== previousChapter) {
      section.dataset.chapter = String(chapter)
      previousChapter = chapter
    }
    section.style.setProperty('--scene-progress', String(progress))
  }

  function update() {
    raf = 0
    if (!enabled || !near) return
    if (positionDirty) {
      positionDirty = false
      syncPosition()
    }
    draw()
    fillQueue()
  }

  function schedule() {
    if (enabled && near && !raf) raf = requestAnimationFrame(update)
  }

  function positionChanged() {
    positionDirty = true
    schedule()
  }

  function geometryChanged() {
    geometryDirty = true
    positionChanged()
  }

  const observer = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting
    positionChanged()
  }, { rootMargin: '220px 0px' })
  const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(geometryChanged) : undefined

  observer.observe(section)
  resizeObserver?.observe(section)
  resizeObserver?.observe(stickyStage)
  window.addEventListener('scroll', positionChanged, { passive: true })
  window.addEventListener('resize', geometryChanged, { passive: true })

  function stopPlayback() {
    if (!enabled) return
    enabled = false
    observer.disconnect()
    resizeObserver?.disconnect()
    window.removeEventListener('scroll', positionChanged)
    window.removeEventListener('resize', geometryChanged)
    cancelAnimationFrame(raf)
    pending.forEach((photo) => photo.removeAttribute('src'))
    pending.clear()
    ready.clear()
    surface.clearRect(0, 0, track.width, track.height)
    section.style.removeProperty('--scene-progress')
    delete section.dataset.frameReady
    delete section.dataset.frameFailed
    delete section.dataset.chapter
  }

  return () => {
    stopPlayback()
    delete section.dataset.sequence
  }
}
