'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, MotionConfig } from 'framer-motion'

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block overflow-hidden pb-[0.22em]">
      <motion.span
        className="block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.42, duration: 0.01 }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-resolute-primary"
        initial={{ x: '-101%' }}
        animate={{ x: ['-101%', '0%', '101%'] }}
        transition={{ delay, duration: 0.95, times: [0, 0.5, 1], ease: EASE_OUT }}
      />
    </span>
  )
}

export default function SolutionHero({
  eyebrow,
  title,
  lead,
  image,
  crumbTitle,
  stats,
}: {
  eyebrow: string
  title: string
  lead: string
  image: string
  crumbTitle: string
  stats: { value: string; label: string }[]
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[78vh] w-full flex-col overflow-hidden bg-black text-white">
        {/* Background image (steady, no slow zoom) */}
        <div className="absolute inset-0">
          <Image src={image} alt={title} fill priority sizes="100vw" className="object-cover" />
        </div>

        {/* Legibility gradient & vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/85" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)' }}
        />

        {/* Subtle CRT / bad-TV tactical monitor overlay */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: [0.55, 0.7, 0.5, 0.68, 0.58] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.32) 0px, rgba(0,0,0,0.32) 1px, transparent 1px, transparent 3px)',
          }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-white/[0.07] to-transparent"
          initial={{ y: '-100%' }}
          animate={{ y: '900%' }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-overlay"
          animate={{ opacity: [0.04, 0.12, 0.05, 0.1, 0.04], x: [0, 1, -1, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 1px, transparent 1px, transparent 4px)',
          }}
        />

        {/* Hero body */}
        <div className="relative z-10 flex flex-1 flex-col justify-center">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-24">
            {/* Breadcrumb (Solutions is intentionally non-clickable) */}
            <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs uppercase tracking-widest text-gray-300">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white transition">
                    Home
                  </Link>
                </li>
                <li aria-hidden className="text-white/40">/</li>
                <li className="text-gray-400">Solutions</li>
                <li aria-hidden className="text-white/40">/</li>
                <li className="text-white">{crumbTitle}</li>
              </ol>
            </nav>

            <motion.p
              className="font-mono text-xs md:text-sm uppercase tracking-[0.28em] text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              {eyebrow}
            </motion.p>

            {/* Headline with homepage-matched red hover block sweep */}
            <div className="group relative mt-4 inline-block max-w-5xl cursor-default overflow-hidden px-3 py-3 -mx-3">
              <div
                aria-hidden
                className="absolute inset-y-0 -left-[8%] w-[116%] -translate-x-[115%] -skew-x-12 bg-red-900 transition-transform duration-[2800ms] ease-out group-hover:translate-x-0 group-hover:duration-700"
              />
              <div
                aria-hidden
                className="absolute inset-y-0 -left-[8%] w-[116%] -translate-x-[115%] -skew-x-12 bg-resolute-primary transition-transform delay-100 duration-[2800ms] ease-out group-hover:translate-x-0 group-hover:duration-700"
              />
              <div className="relative z-10">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] tracking-tight text-white drop-shadow-2xl">
                  <Reveal delay={0.25}>{title}</Reveal>
                </h1>
              </div>
            </div>

            <motion.div
              className="mt-4 h-1 w-24 bg-resolute-primary origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.75, duration: 0.7, ease: EASE_OUT }}
            />

            <motion.p
              className="mt-7 max-w-3xl text-lg md:text-xl text-white leading-relaxed drop-shadow-md"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7, ease: EASE_OUT }}
            >
              {lead}
            </motion.p>

            <motion.div
              className="mt-12 md:mt-14 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7, ease: EASE_OUT }}
            >
              <Link
                href="/contact"
                className="rounded-full bg-resolute-primary px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition hover:bg-red-700"
              >
                Request a Quote
              </Link>
              <Link
                href="/products#aircraft"
                className="rounded-full border-2 border-white bg-black/40 backdrop-blur-sm px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-gray-900"
              >
                Resolute Eagle Specs
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom translucent stat bar (matches homepage) */}
        <motion.div
          className="relative z-10 border-t border-white/10 bg-black/55 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.7, ease: EASE_OUT }}
        >
          <dl className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-4 md:py-5 text-center">
                <dd className="text-xl sm:text-2xl md:text-3xl font-bold text-white tabular-nums">{s.value}</dd>
                <dt className="mt-1 font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-300">{s.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
