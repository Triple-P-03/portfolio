import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#020617] via-[#031b24] to-[#020617]">
      {/* Large gradient background that reacts to mouse */}
      <div 
        className="absolute inset-0 opacity-80 transition-opacity duration-300"
        style={{
          background: `radial-gradient(750px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(21, 97, 109, 0.35), transparent 60%)`
        }}
      />

      {/* Static patterns */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(21,97,109,0.35),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(120,41,15,0.45),_transparent_55%)]" />
        <div className="absolute inset-0 opacity-25 bg-[linear-gradient(to_right,rgba(15,23,42,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.7)_1px,transparent_1px)] bg-[size:46px_46px]" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Left: Photo/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0 w-full md:w-auto"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
              className="relative"
            >
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-[#15616D] via-[#FF7D00] to-[#78290F] opacity-60 blur-xl animate-pulse" />
              
              {/* Hexagon shape container */}
              <div className="relative">
                <svg className="w-64 h-64 md:w-80 md:h-80" viewBox="0 0 200 200">
                  <defs>
                    <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#15616D" />
                      <stop offset="50%" stopColor="#FF7D00" />
                      <stop offset="100%" stopColor="#78290F" />
                    </linearGradient>
                  </defs>
                  {/* Hexagon shape */}
                  <motion.polygon
                    points="100,20 180,60 180,140 100,180 20,140 20,60"
                    fill="url(#hexGradient)"
                    opacity="0.2"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  <polygon
                    points="100,30 170,65 170,135 100,170 30,135 30,65"
                    fill="#FFECD1"
                    stroke="url(#hexGradient)"
                    strokeWidth="3"
                  />
                </svg>
                
                {/* Inner circle with initials */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-gradient-to-br from-[#FFECD1] to-white flex items-center justify-center text-5xl md:text-6xl font-bold text-[#15616D] shadow-[0_20px_60px_rgba(21,97,109,0.3)] border-4 border-white/90 relative overflow-hidden"
                  >
                    {/* Decorative pattern inside */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#15616D] rounded-br-full" />
                      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#FF7D00] rounded-tl-full" />
                    </div>
                    <span className="relative z-10">
                      <img src="./2.png" alt="" />
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Name and Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-1 text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#15616D]/50 bg-slate-900/80 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7D00] animate-pulse" />
              Available for freelance &amp; full-time
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-[#15616D] via-[#FF7D00] to-[#78290F] bg-clip-text text-transparent"
            >
              Prathmesh Pakhale
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-lg md:text-xl lg:text-2xl text-slate-200 mb-8 max-w-xl"
            >
              Full Stack Developer | Creative Problem Solver
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex gap-4 justify-center md:justify-start flex-wrap"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-[#15616D] text-white rounded-full font-semibold shadow-md hover:bg-[#124f58] transition-colors border border-[#0e3940]"
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent text-slate-200 rounded-full font-semibold shadow-sm hover:bg-slate-800/50 transition-colors border border-slate-700 backdrop-blur"
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-7 h-11 border-2 border-[#15616D]/30 rounded-full flex justify-center bg-[#FFECD1]/80 backdrop-blur-md"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-3 bg-[#15616D] rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection

