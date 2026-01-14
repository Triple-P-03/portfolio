import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'

const ProjectsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard. Built with React, Node.js, and MongoDB.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "🛒",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      tech: ["Vue.js", "Firebase", "Tailwind CSS"],
      image: "📋",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management with data visualization, scheduling, and performance tracking across multiple platforms.",
      tech: ["React", "D3.js", "Python", "PostgreSQL"],
      image: "📊",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      title: "Weather App",
      description: "Beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      tech: ["React", "OpenWeather API", "Chart.js"],
      image: "🌤️",
      color: "from-orange-500 to-yellow-500"
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing projects, skills, and achievements with smooth animations and modern design.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      image: "💼",
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      title: "Chat Application",
      description: "Real-time chat application with end-to-end encryption, file sharing, and video call capabilities.",
      tech: ["Socket.io", "React", "Node.js", "WebRTC"],
      image: "💬",
      color: "from-teal-500 to-blue-500"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [projects.length])

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-24 bg-gradient-to-br from-[#020617] via-[#020d16] to-[#020617] overflow-hidden"
    >
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-55">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(21,97,109,0.45),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(120,41,15,0.5),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.6)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900/70 border border-slate-700 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7D00] animate-pulse" />
            Selected Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-300 via-emerald-300 to-orange-300 bg-clip-text text-transparent">
            My Projects
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            A curated selection of things I&apos;ve built recently.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur-xl shadow-[0_18px_50px_rgba(15,23,42,0.9)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative flex flex-col md:flex-row min-h-[420px]"
              >
                {/* Left: visual / image area */}
                <div className="relative md:w-1/2 overflow-hidden border-b md:border-b-0 md:border-r border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
                  {/* Accent circles */}
                  <div className="absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[#15616D]/25 blur-3xl" />
                  <div className="absolute bottom-[-3rem] -left-10 h-40 w-40 rounded-full bg-[#FF7D00]/20 blur-3xl" />

                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.6, type: 'spring' }}
                    className="relative flex h-full items-center justify-center p-10"
                  >
                    <div className="relative w-full max-w-xs aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700 shadow-xl shadow-black/60 overflow-hidden">
                      {/* Fake window header */}
                      <div className="flex items-center gap-1 px-3 py-2 border-b border-[#FFECD1] bg-[#15616D]/10 backdrop-blur-md">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF7D00]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFECD1]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#78290F]" />
                        <span className="ml-3 h-1.5 flex-1 rounded bg-[#FFECD1]" />
                      </div>

                      {/* Emoji centerpiece */}
                      <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 pb-8 pt-6">
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{ repeat: Infinity, duration: 3 }}
                          className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#15616D] via-[#FF7D00] to-[#78290F] text-5xl shadow-lg shadow-[#78290F]/50 border border-white/80"
                        >
                          {projects[currentIndex].image}
                        </motion.div>
                        <div className="w-full space-y-2">
                          <div className="h-2 rounded-full bg-[#15616D]/40 w-3/4" />
                          <div className="h-2 rounded-full bg-[#78290F]/20 w-1/2" />
                          <div className="flex gap-2 pt-2">
                            <span className="h-6 flex-1 rounded-full bg-[#15616D]/20 border border-[#15616D]/40" />
                            <span className="h-6 flex-1 rounded-full bg-[#FF7D00]/20" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right: details area */}
                <div className="md:w-1/2 flex flex-col justify-center p-8 md:p-10 gap-6">
                  <div className="space-y-3 text-center md:text-left">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                      Featured Project #{projects[currentIndex].id}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-semibold text-slate-100">
                      {projects[currentIndex].title}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed text-slate-300">
                      {projects[currentIndex].description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {projects[currentIndex].tech.map((tech, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 * idx }}
                          className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800/60 text-xs font-medium text-slate-200 backdrop-blur-sm"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF7D00] text-white border border-[#78290F]/40 text-[10px]">
                        LIVE
                      </span>
                      <span>Available to demo &amp; extend</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="group inline-flex items-center gap-1.5 rounded-full border border-[#15616D]/40 bg-[#15616D] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#124f58]">
                        <span>View details</span>
                        <span className="transition-transform group-hover:translate-x-0.5">↗</span>
                      </button>
                      <button className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7D00]/40 px-4 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800/50 transition">
                        Code
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#15616D] hover:bg-[#124f58] text-white p-3 rounded-full transition-all duration-300 z-10 border border-[#0e3940] shadow-md"
              aria-label="Previous project"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#15616D] hover:bg-[#124f58] text-white p-3 rounded-full transition-all duration-300 z-10 border border-[#0e3940] shadow-md"
              aria-label="Next project"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-10 h-2.5 bg-[#FF7D00] shadow-[0_0_14px_rgba(255,125,0,0.8)]'
                    : 'w-2.5 h-2.5 bg-[#d3c8b7] hover:bg-[#15616D]/60'
                }`}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>

          {/* Project Grid (thumbnails) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-10"
          >
            {projects.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                whileHover={{ y: -4, scale: 1.03 }}
                onClick={() => goToSlide(index)}
                className={`relative group overflow-hidden rounded-2xl border ${
                  index === currentIndex
                    ? 'border-[#FF7D00] bg-[#FF7D00]/10'
                    : 'border-slate-700 bg-slate-900/60 hover:border-[#15616D]'
                } transition-all`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-br from-[#15616D] via-[#FF7D00] to-[#78290F] transition-opacity" />
                <div className="relative flex flex-col items-center gap-2 px-3 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-2xl shadow-md shadow-black/50">
                    {project.image}
                  </div>
                  <h4 className="text-xs font-medium text-slate-200 text-center line-clamp-2">
                    {project.title}
                  </h4>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection

