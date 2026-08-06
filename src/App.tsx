import { Route, Routes } from 'react-router-dom'
import { useTheme } from '@/hooks/useTheme'
import { Navbar } from '@/components/Navbar'
import { ScrollProgress } from '@/components/ScrollProgress'
import { BackToTop } from '@/components/BackToTop'
import { Hero } from '@/components/Hero'
import { Summary } from '@/components/Summary'
import { LookingFor } from '@/components/LookingFor'
import { Experience } from '@/components/Experience'
import { Education } from '@/components/Education'
import { Certifications } from '@/components/Certifications'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'
import { TechStack } from '@/components/TechStack'
import { Achievements } from '@/components/Achievements'
import { Timeline } from '@/components/Timeline'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import ProjectDetail from '@/pages/ProjectDetail'

function Home() {
  return (
    <>
      <Hero />
      <Summary />
      <LookingFor />
      <Experience />
      <Education />
      <Certifications />
      <Projects />
      <Skills />
      <TechStack />
      <Achievements />
      <Timeline />
      <Contact />
    </>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Navbar theme={theme} toggle={toggle} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <BackToTop />
    </div>
  )
}