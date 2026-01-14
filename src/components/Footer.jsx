import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Footer = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "ppakhale03@gmail.com",
      link: "#"
    },
    {
      icon: "📱",
      label: "Phone",
      value: "+91 8806605405",
      link: "tel:+15551234567"
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "Prathmesh Pakhale",
      link: "https://www.linkedin.com/in/prathmesh-pakhale-387968330/"
    },
    {
      icon: "🐙",
      label: "GitHub",
      value: "triplep03",
      link: "https://github.com/Triple-P-03"
    },
 
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative py-20 bg-gradient-to-b from-[#020617] via-[#020d16] to-[#020617] overflow-hidden text-slate-100"
    >
      {/* Background patterns */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(21,97,109,0.45),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(120,41,15,0.5),_transparent_60%)]" />
        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,rgba(15,23,42,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.7)_1px,transparent_1px)] bg-[size:46px_46px]" />
      </div>

      <div className="relative container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 backdrop-blur-sm px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF7D00] animate-pulse" />
            Let&apos;s Connect
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto"
        >
          {contactInfo.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-900/70 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:bg-slate-900 transition-all group shadow-md"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {contact.icon}
              </div>
              <h3 className="text-lg font-semibold mb-1 text-slate-100">{contact.label}</h3>
              <p className="text-slate-300 group-hover:text-white transition-colors">
                {contact.value}
              </p>
            </motion.a>
          ))}
        </motion.div>

        {/* Additional Contact Form Section (Optional) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Send me a message</h3>
          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#15616D] focus:border-transparent"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#15616D] focus:border-transparent"
              />
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full px-4 py-3 rounded-lg bg-slate-900/70 border border-slate-700 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#15616D] focus:border-transparent resize-none"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-6 py-3 bg-[#15616D] hover:bg-[#124f58] rounded-lg font-semibold text-white transition-colors"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12 pt-8 border-t border-slate-800"
        >
          <p className="text-slate-400">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

