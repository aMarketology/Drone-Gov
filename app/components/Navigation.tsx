'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navSolutions } from '@/lib/site-data'

type NavItem = { name: string; href?: string; children?: { name: string; href: string }[] }

const items: NavItem[] = [
  { name: 'Products', href: '/products' },
  { name: 'Solutions', children: navSolutions },
  { name: 'Integration', href: '/integration' },
  { name: 'News', href: '/news' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
]

export default function Navigation({ solid = false }: { solid?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filled = solid || scrolled || mobileMenuOpen

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        filled ? 'bg-gray-900/90 backdrop-blur-md shadow-lg' : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex-shrink-0" aria-label="Resolute ISR home">
            <Image
              src="/resolute-logo.png"
              alt="Resolute ISR Logo"
              width={240}
              height={80}
              className="h-14 w-auto transition-all duration-300 hover:scale-105"
            />
          </Link>

          {/* Desktop menu */}
          <div className="hidden lg:flex gap-7 items-center">
            {items.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setOpenMenu(item.name)}
                onMouseLeave={() => setOpenMenu(null)}
                onFocus={() => item.children && setOpenMenu(item.name)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu(null)
                }}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className="font-medium text-white hover:text-resolute-primary transition-colors text-sm py-2 inline-flex items-center gap-1"
                  >
                    {item.name}
                    {item.children && (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === item.name ? null : item.name)}
                    aria-expanded={openMenu === item.name}
                    className="font-medium text-white hover:text-resolute-primary transition-colors text-sm py-2 inline-flex items-center gap-1 cursor-default"
                  >
                    {item.name}
                    {item.children && (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </button>
                )}
                <AnimatePresence>
                  {item.children && openMenu === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full pt-2 w-64"
                    >
                      <div className="rounded-lg bg-white shadow-xl border border-gray-100 py-2 overflow-hidden">
                        {item.href && (
                          <>
                            <Link href={item.href} className="block px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-red-50 hover:text-resolute-primary">
                              All {item.name}
                            </Link>
                            <div className="my-1 border-t border-gray-100" />
                          </>
                        )}
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            onClick={() => setOpenMenu(null)}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-resolute-primary"
                          >
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Link
              href="/contact"
              className="font-semibold px-5 py-2 rounded-lg transition-all bg-resolute-primary text-white hover:bg-red-700 text-sm"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <motion.button
            className="lg:hidden flex flex-col gap-1.5 z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <motion.div className="w-6 h-0.5 bg-white" animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }} />
            <motion.div className="w-6 h-0.5 bg-white" animate={{ opacity: mobileMenuOpen ? 0 : 1 }} />
            <motion.div className="w-6 h-0.5 bg-white" animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }} />
          </motion.button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-1 bg-white rounded-lg mt-3 shadow-xl max-h-[75vh] overflow-y-auto">
                {items.map((item) => (
                  <div key={item.name}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="block px-4 py-3 text-gray-900 font-semibold hover:bg-red-50 hover:text-resolute-primary"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <div className="px-4 py-3 text-gray-900 font-semibold">{item.name}</div>
                    )}
                    {item.children && (
                      <div className="pb-2">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className="block pl-8 pr-4 py-2 text-sm text-gray-600 hover:text-resolute-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link href="/safety" className="block px-4 py-3 text-gray-900 font-semibold hover:bg-red-50" onClick={() => setMobileMenuOpen(false)}>
                  Safety
                </Link>
                <div className="px-4 pt-2">
                  <Link
                    href="/contact"
                    className="block w-full bg-resolute-primary hover:bg-red-700 text-white text-center font-semibold px-6 py-3 rounded-lg transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
