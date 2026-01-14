import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const GoalsSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const goals = [
    {
      icon: "🎯",
      title: "Build Impactful Solutions",
      description: "Create applications that solve real-world problems and make a positive difference in people's lives."
    },
    {
      icon: "🚀",
      title: "Continuous Learning",
      description: "Stay updated with the latest technologies and best practices in software development."
    },
    {
      icon: "💡",
      title: "Innovation & Creativity",
      description: "Think outside the box and bring creative solutions to complex technical challenges."
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description: "Work effectively in teams, share knowledge, and contribute to open-source projects."
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="goals" ref={ref} className="relative py-24 bg-gradient-to-b from-[#020617] via-[#020d16] to-[#020617] overflow-hidden">
      {/* Soft background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-24 -left-10 h-64 w-64 rounded-full bg-[#15616D]/40 blur-3xl" />
        <div className="absolute bottom-[-6rem] -right-16 h-72 w-72 rounded-full bg-[#FF7D00]/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.9),_transparent_55%)]" />
      </div>

      <div className="relative container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF7D00]" />
            My Focus
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-300 via-emerald-300 to-orange-300 bg-clip-text text-transparent">
            My Goals
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            What drives me and what I aim to achieve in my career
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {goals.map((goal, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-slate-800"
            >
              <div className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_top,_rgba(21,97,109,0.18),_transparent_55%)]" />
              <div className="relative">
                <div className="text-4xl mb-4 inline-flex items-center justify-center rounded-2xl bg-slate-800 p-3 border border-slate-700">
                  {goal.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-50">{goal.title}</h3>
                <p className="text-slate-300 leading-relaxed text-sm">
                  {goal.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default GoalsSection

