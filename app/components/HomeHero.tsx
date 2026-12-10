'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, MotionConfig, useInView, useReducedMotion, useMotionValue, useSpring } from 'framer-motion'

// Set to true to bring back the cursor-following TRK 01 scope.
const SHOW_RETICLE = false
const SLIDE_MS = 7000
const FADE_S = 1.6
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

const slides = [
  { src: '/IMG_1173 Kenneth Burger.JPG', alt: 'Resolute Eagle unmanned aircraft in the field', origin: '30% 40%' },
  { src: '/IMG_1198 Kenneth Burger.JPG', alt: 'Resolute Eagle Group 3 UAS ready for launch', origin: '70% 50%' },
  { src: '/IMG_1199 Kenneth Burger.JPG', alt: 'Resolute Eagle runway-independent operations', origin: '50% 60%' },
]

type Stat = { label: string; value?: number; prefix?: string; suffix?: string; text?: string }
const stats: Stat[] = [
  { value: 1000, suffix: ' nm', label: 'Max range' },
  { value: 21, suffix: ' hrs', label: 'Max endurance' },
  { prefix: 'Group ', value: 3, label: 'DoD UAS class' },
  { text: 'None', label: 'Runway required' },
]

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Counts up once when scrolled into view. Final value is always available to screen readers / crawlers. */
function CountUp({ to, prefix = '', suffix = '', duration = 1.6, delay = 0 }: { to: number; prefix?: string; suffix?: string; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setN(to)
      return
    }
    let raf = 0
    let start: number | null = null
    const tick = (t: number) => {
      if (start === null) start = t + delay * 1000
      const p = Math.min(1, Math.max(0, (t - start) / (duration * 1000)))
      setN(Math.round((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, to, duration, delay])

  const final = `${prefix}${to.toLocaleString('en-US')}${suffix}`
  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {prefix}
        {n.toLocaleString('en-US')}
        {suffix}
      </span>
    </>
  )
}

/** Headline line: a red block wipes across, and the text appears behind it as it passes. */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative block overflow-hidden pb-[0.2em]">
      <motion.span
        className="block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.45, duration: 0.01 }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-resolute-primary"
        initial={{ x: '-101%' }}
        animate={{ x: ['-101%', '0%', '101%'] }}
        transition={{ delay, duration: 1.0, times: [0, 0.5, 1], ease: EASE_OUT }}
      />
    </span>
  )
}

/** Crosshair that follows the cursor with a spring. Desktop / fine pointer only. */
function Reticle({ x, y }: { x: ReturnType<typeof useSpring>; y: ReturnType<typeof useSpring> }) {
  return (
    <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block -ml-14 -mt-14 font-mono text-[10px] tracking-widest text-white/80" style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, scale: 1.5 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ delay: 1, duration: 0.6, ease: EASE_OUT }}
      >
        <div className="relative h-28 w-28 rounded-full border border-white/70">
          <motion.span className="absolute inset-2 rounded-full border border-dashed border-white/40" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
          <span className="absolute left-1/2 -top-3 h-6 w-px -translate-x-1/2 bg-white/80" />
          <span className="absolute left-1/2 -bottom-3 h-6 w-px -translate-x-1/2 bg-white/80" />
          <span className="absolute top-1/2 -left-3 h-px w-6 -translate-y-1/2 bg-white/80" />
          <span className="absolute top-1/2 -right-3 h-px w-6 -translate-y-1/2 bg-white/80" />
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 border border-resolute-primary" />
        </div>
        <p className="mt-4 text-center">TRK 01</p>
      </motion.div>
    </motion.div>
  )
}
function UtcClock() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const update = () => setTime(new Date().toISOString().slice(11, 19))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">UTC {time ?? '--:--:--'}Z</span>
}

/* ------------------------------------------------------------------ */
/* HUD overlay (decorative)                                            */
/* ------------------------------------------------------------------ */

function Hud() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-4 md:inset-x-10 top-24 md:top-28 bottom-4 md:bottom-6 font-mono text-[10px] md:text-xs tracking-widest text-white/80">

      

      <motion.div className="absolute right-4 top-3 md:right-6 md:top-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <UtcClock />
      </motion.div>

      <motion.div
        className="absolute left-4 bottom-3 md:left-6 md:bottom-4 hidden sm:flex flex-wrap gap-x-4 gap-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span>ALT <CountUp to={21000} delay={1.2} /> FT DA</span>
        <span className="text-white/40">|</span>
        <span>SPD 70–100 KIAS</span>
        <span className="text-white/40">|</span>
        <span>END <CountUp to={21} delay={1.2} /> HR</span>
        <span className="text-white/40">|</span>
        <span>RNG <CountUp to={1000} delay={1.2} /> NM</span>
      </motion.div>

    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function HomeHero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  const sx = useSpring(mx, { stiffness: 3.5, damping: 5, mass: 1.5 })
  const sy = useSpring(my, { stiffness: 3.5, damping: 5, mass: 1.5 })

  const restPosition = () => {
    const r = heroRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set(r.width * 0.82)
    my.set(r.height * 0.33)
  }
  useEffect(() => {
    restPosition()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onMove = (e: React.MouseEvent) => {
    const r = heroRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  // Auto-advance (off for reduced-motion users, paused in background tabs). Resets on manual selection.
  useEffect(() => {
    if (reduce || paused) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, reduce, paused])

  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <section ref={heroRef} onMouseMove={onMove} onMouseLeave={restPosition} className="relative flex h-screen min-h-[640px] w-full flex-col overflow-hidden bg-black" aria-label="Resolute Eagle">
        {/* Slides: crossfade + slow zoom on the visible slide */}
        {slides.map((s, i) => {
          const active = i === index
          return (
            <motion.div
              key={s.src}
              className="absolute inset-0"
              style={{ transformOrigin: s.origin }}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={active ? { opacity: 1, scale: 1.14 } : { opacity: 0, scale: 1.02 }}
              transition={
                active
                  ? { opacity: { duration: FADE_S, ease: 'easeInOut' }, scale: { duration: SLIDE_MS / 1000 + FADE_S, ease: 'linear' } }
                  : { opacity: { duration: FADE_S, ease: 'easeInOut' }, scale: { delay: FADE_S, duration: 0 } }
              }
            >
              <Image src={s.src} alt={s.alt} fill sizes="100vw" priority={i === 0} className="object-cover" />
            </motion.div>
          )
        })}

        {/* Overlays: legibility gradient, vignette, faint scanlines */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/80" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)' }} />
        <div
          className="absolute inset-0 opacity-60 mix-blend-overlay"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)' }}
        />

        <div className="relative z-10 flex-1">
          <Hud />

          {/* Slide progress indicators */}
          <div className="absolute right-8 bottom-9 md:right-16 md:bottom-12 z-20 flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                onClick={() => setIndex(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                className="relative h-1 w-8 md:w-12 overflow-hidden rounded-full bg-white/30 hover:bg-white/50 transition"
              >
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-white"
                    initial={{ width: reduce ? '100%' : '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: reduce || paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Headline */}
          <div className="flex h-full items-center justify-center px-6 pt-28 pb-16 text-center">
            <div className="max-w-5xl">
              <motion.p
                className="font-mono text-xs md:text-sm tracking-[0.3em] text-gray-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                INTELLIGENCE · SURVEILLANCE · RECONNAISSANCE
              </motion.p>

              <div className="group relative mt-3 cursor-default overflow-hidden px-4 py-5 md:px-12">
                {/* Hover: layered red blocks sweep across behind the headline */}
                <div aria-hidden className="absolute inset-y-0 -left-[8%] w-[116%] -translate-x-[115%] -skew-x-12 bg-red-900 transition-transform duration-[2800ms] ease-out group-hover:translate-x-0 group-hover:duration-700" />
                <div aria-hidden className="absolute inset-y-0 -left-[8%] w-[116%] -translate-x-[115%] -skew-x-12 bg-resolute-primary transition-transform delay-100 duration-[2800ms] ease-out group-hover:translate-x-0 group-hover:duration-700" />
                <div className="relative z-10">
              <h1 className="mt-5 text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white drop-shadow-2xl">
                <Reveal delay={0.35}>RESOLUTE EAGLE</Reveal>
              </h1>

              <motion.div
                className="mx-auto mt-5 h-1 w-24 md:w-36 bg-resolute-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.95, duration: 0.8, ease: EASE_OUT }}
              />

              <div className="mt-6 text-xl sm:text-2xl md:text-3xl font-semibold text-white drop-shadow-lg">
                <Reveal delay={1.05}>The runway-independent Group 3 UAS for long-range ISR.</Reveal>
              </div>
                </div>
              </div>

              <motion.div
                className="mt-10 flex flex-wrap justify-center gap-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.35, duration: 0.7, ease: EASE_OUT }}
              >
                <Link href="/products#aircraft" className="rounded-full bg-resolute-primary px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition hover:bg-red-700">
                  View Specs
                </Link>
                <Link href="/contact" className="rounded-full border-2 border-white px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-gray-900">
                  Request a Quote
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {SHOW_RETICLE && !reduce && <Reticle x={sx} y={sy} />}

        {/* Stat bar */}
        <motion.div
          className="relative z-10 border-t border-white/10 bg-black/55 backdrop-blur-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7, ease: EASE_OUT }}
        >
          <dl className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-4 md:py-6 text-center">
                <dd className="text-2xl md:text-4xl font-bold text-white">
                  {s.text ?? <CountUp to={s.value!} prefix={s.prefix} suffix={s.suffix} delay={1.6} />}
                </dd>
                <dt className="mt-1 font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-300">{s.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
