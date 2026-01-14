import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const sections = [
  { id: 'top', label: 'Home' },
  { id: 'goals', label: 'My Goals' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id) => {
    setMenuOpen(false)
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const element = document.getElementById(id)
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? 'py-2' : 'py-3'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`flex items-center justify-between rounded-full border px-4 py-2 shadow-sm ${
            scrolled
              ? 'border-slate-700 bg-slate-900/90 backdrop-blur-xl'
              : 'border-slate-700 bg-slate-900/80 backdrop-blur-lg'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => handleNavClick('top')}
            className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-slate-100"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#15616D] via-[#FF7D00] to-[#78290F] text-xs shadow-md shadow-[#78290F]/40 border border-white/80">
              JD
            </span>
            <span className="hidden sm:inline text-xs uppercase tracking-[0.25em] text-slate-400">
              Portfolio
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 text-sm">
            {sections.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="rounded-full px-3 py-1.5 text-slate-200 hover:text-white hover:bg-slate-800 transition-colors text-xs font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleNavClick('projects')}
              className="rounded-full border border-[#15616D]/40 bg-[#15616D] px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#124f58]"
            >
              View Work
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-slate-100"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Menu</span>
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 2 } : { rotate: 0, y: 0 }}
              className="absolute h-0.5 w-4 bg-slate-100"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="absolute h-0.5 w-4 bg-slate-100"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -2 } : { rotate: 0, y: 0 }}
              className="absolute h-0.5 w-4 bg-slate-100"
            />
          </button>
        </motion.nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-2 rounded-2xl border border-slate-800 bg-slate-900/95 backdrop-blur-xl py-2 shadow-md"
            >
              {sections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Navbar


