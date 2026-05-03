import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import AboutSection from './components/AboutSection'
import AnimatedBackground from './components/AnimatedBackground'
import BackToTop from './components/BackToTop'
import CertificationsSection from './components/CertificationsSection'
import ChatbotWidget from './components/ChatbotWidget'
import ContactSection from './components/ContactSection'
import CursorGlow from './components/CursorGlow'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import HeroSection from './components/HeroSection'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import ProjectsSection from './components/ProjectsSection'
import ScrollProgress from './components/ScrollProgress'
import SkillsSection from './components/SkillsSection'
import heroPortrait from './assets/komal-profile.png'
import {
  aboutSummary,
  chatbotMeta,
  certifications,
  education,
  experience,
  heroLines,
  personal,
  projects,
  skills,
  stats,
} from './data/portfolioData'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen bg-night text-mist">
      <AnimatedBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar name={personal.name} />

      <AnimatePresence>{isLoading ? <LoadingScreen /> : null}</AnimatePresence>

      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 16 : 0 }}
        transition={{ duration: 0.75 }}
      >
        <HeroSection personal={personal} heroLines={heroLines} profileImage={heroPortrait} />
        <AboutSection summary={aboutSummary} stats={stats} />
        <ExperienceSection experience={experience} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <CertificationsSection certifications={certifications} />
        <EducationSection education={education} />
        <ContactSection personal={personal} />
      </motion.main>

      <ChatbotWidget
        portfolio={{
          personal,
          aboutSummary,
          experience,
          projects,
          skills,
          certifications,
          education,
          chatbotMeta,
        }}
      />
      <BackToTop />
    </div>
  )
}

export default App
