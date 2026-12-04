import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function playOpening(root, lenis, onDone) {
  const opening = root.querySelector('.opening')
  if (!opening) return

  document.body.classList.add('is-locked')
  lenis.stop()

  let done = false
  const finish = () => {
    if (done) return
    done = true
    opening.style.display = 'none'
    document.body.classList.remove('is-locked')
    lenis.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    lenis.resize()
    lenis.start()
    requestAnimationFrame(() => {
      ScrollTrigger.refresh(true)
      window.scrollTo(0, 0)
      if (onDone) onDone()
    })
  }

  if (reduced()) {
    finish()
    return
  }

  const prefix = opening.querySelector('[data-part="prefix"]')
  const code = opening.querySelector('[data-part="code"]')
  const tld = opening.querySelector('[data-part="tld"]')
  const char = opening.querySelector('.opening__char')
  const punch = opening.querySelector('.opening__punch')

  const tl = gsap.timeline({
    defaults: { ease: 'expo.out' },
    onComplete: finish,
  })

  tl.fromTo('.opening__url', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1.4 })
    .to([prefix, tld], { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 2.1)
    .to(code, { scale: 1.34, letterSpacing: '0.9em', duration: 1.5 }, 2.1)
    .to(code, { opacity: 0, duration: 0.7, ease: 'power2.in' }, 3.2)
    .fromTo(
      char,
      { opacity: 0, scale: 0.62, color: '#2a231d' },
      { opacity: 1, scale: 1, color: '#cbbda6', duration: 1.6, ease: 'power2.out' },
      3.3,
    )
    .to(char, { scale: 24, duration: 2.6, ease: 'power3.in' }, 4.5)
    .to(char, { color: '#6f6355', duration: 2.6, ease: 'power2.in' }, 4.5)
    .to(punch, { opacity: 1, duration: 1.1, ease: 'power2.in' }, 5.3)
    .to(opening, { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 6.1)
    .to(punch, { opacity: 0, duration: 0.9 }, 6.1)

  const abort = () => {
    if (done) return
    window.removeEventListener('keydown', abort)
    opening.removeEventListener('click', abort)
    tl.timeScale(7)
  }
  window.addEventListener('keydown', abort, { once: true })
  opening.addEventListener('click', abort)
}


function focusVision(root) {
  const lines = root.querySelectorAll('.vision__line')
  if (!lines.length || reduced()) return
  gsap.to(lines, {
    filter: 'blur(0px)',
    opacity: 1,
    duration: 1.8,
    ease: 'power2.out',
    stagger: 0.55,
    delay: 0.25,
  })
}

function revealType(root) {
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      yPercent: 108,
      duration: 1.3,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 94%', once: true },
    })
  })

  gsap.utils.toArray('[data-chars]').forEach((el) => {
    const chars = el.querySelectorAll('span')
    if (!chars.length) return
    gsap.from(chars, {
      yPercent: 118,
      opacity: 0,
      duration: 1.35,
      ease: 'expo.out',
      stagger: 0.028,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })
}

function themeSwitch(root) {
  const map = [
    ['#shen', 'earth'],
    ['#zi', 'ink'],
    ['#su', 'paper'],
    ['#wang', 'net'],
    ['#exit', 'night'],
  ]
  map.forEach(([sel, theme]) => {
    const el = root.querySelector(sel)
    if (!el) return
    ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => (document.body.dataset.theme = theme),
      onEnterBack: () => (document.body.dataset.theme = theme),
    })
  })
}

function chapterBody(root) {
  const vision = root.querySelector('.vision')
  if (!vision) return
  const aside = vision.querySelector('.vision__aside')
  const img = vision.querySelector('.vision__img')

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: vision,
      start: 'top top',
      end: '+=120%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    },
  })
  tl.to(img, { scale: 1.06, filter: 'saturate(0.95) contrast(1.02) brightness(0.94)', duration: 2, ease: 'none' }, 0)
  tl.to(aside, { opacity: 1, duration: 1 }, 0.6)

  const blinds = root.querySelector('.blinds')
  const shutters = root.querySelectorAll('.blinds__shutter')
  if (blinds && shutters.length) {
    const btl = gsap.timeline({
      scrollTrigger: { trigger: blinds, start: 'top top', end: '+=200%', pin: true, scrub: 1, anticipatePin: 1 },
    })
    gsap.set(shutters, { xPercent: 0 })
    shutters.forEach((shutter, i) => {
      btl.to(shutter, { xPercent: 101, duration: 1.5, ease: 'power3.inOut' }, 0.15 + i * 0.34)
    })
  }
}

function horizontal({ section, track, pinEnd }) {
  if (!section || !track) return null
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => '+=' + (distance() + (pinEnd || 0)),
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  })
  return tween
}


function mindStage(root) {
  const mind = root.querySelector('.mind')
  const lines = root.querySelectorAll('.mind__line')
  if (!mind || !lines.length) return

  const tl = gsap.timeline({
    scrollTrigger: { trigger: mind, start: 'top top', end: '+=340%', pin: true, scrub: 1, anticipatePin: 1 },
  })
  lines.forEach((line, i) => {
    tl.fromTo(line, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, i * 1.05)
    if (i < lines.length - 1) {
      tl.to(line, { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' }, i * 1.05 + 0.95)
    }
  })
  tl.to({}, { duration: 0.8 })
}

function glyphChapter(root) {
  const section = root.querySelector('.horiz')
  const track = root.querySelector('.horiz__track')
  const tween = horizontal({ section, track })
  if (!tween) return

}

function ritualChapter(root) {
  const section = root.querySelector('.ritual')
  const track = root.querySelector('.slips')
  if (!section || !track) return

  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
  const tween = gsap.fromTo(
    track,
    { x: () => -distance() },
    {
      x: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + distance(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    },
  )

  const bg = root.querySelector('.ritual__bg')
  if (bg) {
    gsap.to(bg, {
      xPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 1 },
    })
  }

  gsap.utils.toArray('.seal').forEach((seal) => {
    ScrollTrigger.create({
      trigger: seal,
      containerAnimation: tween,
      start: 'left 80%',
      onEnter: () =>
        gsap.fromTo(
          seal,
          { scale: 0, rotate: -14, xPercent: -50 },
          { scale: 1, rotate: -4, xPercent: -50, duration: 0.5, ease: 'back.out(2.4)' },
        ),
    })
  })
}

function netChapter(root) {
  const copies = root.querySelector('.copies')
  if (copies) {
    const tiles = copies.querySelectorAll('.copy')
    gsap.to(tiles, {
      opacity: 1,
      duration: 0.7,
      ease: 'power2.out',
      stagger: { each: 0.014, from: 'random' },
      scrollTrigger: { trigger: copies, start: 'top 85%', once: true },
    })
    gsap.to('.copies__line', {
      opacity: 1,
      y: 0,
      duration: 1.6,
      scrollTrigger: { trigger: copies, start: 'top 55%', once: true },
    })
  }

  const canvas = root.querySelector('.count__canvas')
  if (!canvas) return
  const context = canvas.getContext('2d')
  const TOTAL = 1500
  const dots = []

  const layout = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = canvas.clientWidth * dpr
    canvas.height = canvas.clientHeight * dpr
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const cols = Math.ceil(Math.sqrt((TOTAL * w) / h))
    const rows = Math.ceil(TOTAL / cols)
    const stepX = w / cols
    const stepY = h / rows
    dots.length = 0
    for (let i = 0; i < TOTAL; i += 1) {
      const c = i % cols
      const r = Math.floor(i / cols)
      dots.push({ x: c * stepX + stepX / 2, y: r * stepY + stepY / 2 })
    }
    draw(progress.current)
  }

  const progress = { current: 0 }
  const draw = (p) => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    context.clearRect(0, 0, w, h)
    const n = Math.floor(p * TOTAL)
    const color = getComputedStyle(document.body).getPropertyValue('--fg').trim() || '#d8dade'
    context.fillStyle = color
    context.globalAlpha = 0.5
    for (let i = 0; i < n; i += 1) {
      const d = dots[i]
      context.fillRect(d.x, d.y, 1.6, 1.6)
    }
    context.globalAlpha = 1
  }

  ScrollTrigger.create({
    trigger: '.count',
    start: 'top top',
    end: '+=160%',
    pin: true,
    scrub: 0.6,
    onUpdate: (self) => {
      progress.current = self.progress
      draw(self.progress)
    },
    onRefresh: layout,
  })

  gsap.to('.count__figure', {
    opacity: 1,
    duration: 1.2,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.count', start: 'top top', end: '+=60%', scrub: 1 },
  })
  gsap.to('.count__unit', {
    opacity: 1,
    duration: 1.2,
    scrollTrigger: { trigger: '.count', start: 'top top', end: '+=110%', scrub: 1 },
  })

  layout()
  window.addEventListener('resize', layout)
}

function exitSection(root) {
  const exit = root.querySelector('.exit')
  if (!exit) return
  const hai = exit.querySelector('.exit__hai')
  const lights = exit.querySelector('.exit__lights')
  const credits = exit.querySelector('.exit__colophon')
  const line = exit.querySelector('.exit__line')

  gsap.fromTo(
    hai,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1.6, scrollTrigger: { trigger: exit, start: 'top 70%', once: true } },
  )

  const tl = gsap.timeline({
    scrollTrigger: { trigger: exit, start: 'top top', end: '+=150%', pin: true, scrub: 1 },
  })
  tl.to(hai, { opacity: 0.25, scale: 0.94, duration: 1.4 }, 0)
  tl.to(lights, { opacity: 0.55, duration: 0.6 }, 1.1)
    .to(lights, { opacity: 0.82, duration: 0.6 }, 1.9)
    .to(lights, { opacity: 1, duration: 0.6 }, 2.7)
  tl.fromTo(line, { width: 0, opacity: 0 }, { width: 'min(22rem, 40vw)', opacity: 1, duration: 1.2 }, 3.2)
  tl.to(credits, { opacity: 1, duration: 1.2 }, 3.6)
}

function progressLine(root) {
  const fill = root.querySelector('.progress__fill')
  const label = root.querySelector('.progress__label')
  if (!fill) return
  const parts = ['身', '字', '俗', '网']
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      gsap.set(fill, { scaleY: self.progress })
      if (label) label.textContent = parts[Math.min(3, Math.floor(self.progress * 4))]
    },
  })
}

export function initExperience(root) {
  const lenis = new Lenis({
    lerp: reduced() ? 1 : 0.085,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
    smoothWheel: !reduced(),
  })

  const onTick = (time) => lenis.raf(time * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(onTick)
  gsap.ticker.lagSmoothing(0)

  const ctx = gsap.context(() => {
    playOpening(root, lenis, () => focusVision(root))
    revealType(root)
    themeSwitch(root)
    chapterBody(root)
    mindStage(root)
    glyphChapter(root)
    ritualChapter(root)
    netChapter(root)
    exitSection(root)
    progressLine(root)
  }, root)

  return () => {
    ctx.revert()
    gsap.ticker.remove(onTick)
    lenis.destroy()
  }
}
