import { motion } from 'framer-motion'
import HeroSection from './components/HeroSection'
import GoalsSection from './components/GoalsSection'
import ProjectsSection from './components/ProjectsSection'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <Navbar />
      {/* add an id to top so navbar 'Home' scrolls correctly */}
      <div id="top">
        <HeroSection />
      </div>
      <GoalsSection />
      <ProjectsSection />
      <Footer />
    </div>
  )
}

export default App

