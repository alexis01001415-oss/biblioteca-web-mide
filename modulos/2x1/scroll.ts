const smooth = (a: number, b: number, p: number) => {
  const x = Math.max(0, Math.min(1, (p - a) / (b - a)))
  return x * x * (3 - 2 * x)
}

// El desplazamiento pertenece al documento. No se cancelan eventos de rueda, tacto o teclado.
export function iniciar(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>('.m2-frame')!
  const sticky = root.querySelector<HTMLElement>('.m2-sticky')!
  // Si el Home tiene navegación superpuesta, deja libre su espacio sin modificarla.
  const header = document.querySelector<HTMLElement>('[data-header-root]')
  const menu = document.querySelector<HTMLElement>('button[aria-label="Abrir menú"]')
  const next = root.querySelector<HTMLButtonElement>('.m2-next')!
  const label = next.querySelector<HTMLElement>('.m2-label')!
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('.m2-steps button'))
  const link = root.querySelector<HTMLAnchorElement>('.m2-link')
  const media = matchMedia(
    '(prefers-reduced-motion: no-preference) and (min-height: 480px) and (min-width: 310px)',
  )
  let step = -1,
    raf = 0,
    active = false,
    lastProgress = -1
  const calculate = () => {
    const rect = root.getBoundingClientRect()
    return { top: rect.top, distance: Math.max(1, rect.height - sticky.offsetHeight) }
  }
  const render = () => {
    raf = 0
    if (!active) return
    const { top, distance } = calculate()
    const p = Math.max(0, Math.min(1, -top / distance))
    if (p === lastProgress) return
    lastProgress = p
    const a = smooth(0.015, 0.41, p)
    const b = smooth(0.555, 0.948, p)
    const set = (name: string, value: number) => frame.style.setProperty('--' + name, value.toFixed(5))
    set('split', a - b)
    set('end', b)
    set('phase', p)
    set('intro', 1 - smooth(0.09, 0.175, p))
    set('gift', 1 - smooth(0.24, 0.3, p))
    set('two', smooth(0.3, 0.39, p) - smooth(0.665, 0.745, p))
    set('middle', smooth(0.175, 0.273, p) - smooth(0.565, 0.67, p))
    set('details', smooth(0.731, 0.835, p))
    set('single', p >= 0.222 && p < 0.734 ? 1 : 0)
    set('lift', Math.sin(Math.PI * a) - Math.sin(Math.PI * b))
    const current = p < 0.255 ? 0 : p < 0.821 ? 1 : 2
    if (current !== step) {
      step = current
      frame.dataset.step = String(step)
      buttons.forEach((button, index) => button.setAttribute('aria-current', String(step === index)))
      label.textContent = ['Desliza para descubrir', 'Cómo aplicar el 2x1', 'Volver al inicio'][step]
      next.setAttribute(
        'aria-label',
        ['Desliza para descubrir el regalo', 'Cómo aplicar el 2x1', 'Volver al inicio de la promoción'][
          step
        ],
      )
    }
  }
  const schedule = () => {
    if (!raf && active) raf = requestAnimationFrame(render)
  }
  const move = (index: number, instant = false) => {
    const { top, distance } = calculate()
    window.scrollTo({
      top: window.scrollY + top + distance * [0, 0.48, 1][index],
      behavior: instant ? 'instant' : 'smooth',
    })
  }
  const advance = () => move((step + 1) % 3)
  const jump = (event: Event) => move(buttons.indexOf(event.currentTarget as HTMLButtonElement))
  const showLast = () => {
    if (active && step !== 2) move(2, true)
  }
  const update = () => {
    const top =
      header && ['fixed', 'sticky'].includes(getComputedStyle(header).position) ? header.offsetHeight : 0
    const bottom =
      menu && getComputedStyle(menu).position === 'fixed' && menu.offsetHeight
        ? menu.offsetHeight + (parseFloat(getComputedStyle(menu).bottom) || 0) + 8
        : 0
    const space = window.innerHeight - top - bottom
    active =
      media.matches &&
      space >= 480 &&
      root.clientWidth >= 310 &&
      CSS.supports('width', '1cqw') &&
      CSS.supports('height', '1svh')
    sticky.style.paddingBlock = active ? top + 'px ' + bottom + 'px' : ''
    root.classList.toggle('m2-animated', active)
    lastProgress = -1
    if (active) {
      cancelAnimationFrame(raf)
      render()
    } else {
      frame.removeAttribute('style')
      frame.removeAttribute('data-step')
      step = -1
    }
  }
  if (!('ResizeObserver' in window) || !media.addEventListener) return
  const observer = new ResizeObserver(update)
  observer.observe(root)
  if (header) observer.observe(header)
  if (menu) observer.observe(menu)
  const entrance =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            if (!entries[0].isIntersecting || !active) return
            frame.classList.add('m2-enter')
            entrance?.disconnect()
          },
          { threshold: 0.35 },
        )
      : null
  entrance?.observe(sticky)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', update)
  media.addEventListener('change', update)
  next.addEventListener('click', advance)
  buttons.forEach((button) => button.addEventListener('click', jump))
  link?.addEventListener('focus', showLast)
  update()
  return () => {
    observer.disconnect()
    entrance?.disconnect()
    frame.classList.remove('m2-enter')
    sticky.style.paddingBlock = ''
    frame.removeAttribute('style')
    frame.removeAttribute('data-step')
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', update)
    media.removeEventListener('change', update)
    next.removeEventListener('click', advance)
    buttons.forEach((button) => button.removeEventListener('click', jump))
    link?.removeEventListener('focus', showLast)
    cancelAnimationFrame(raf)
    root.classList.remove('m2-animated')
  }
}
