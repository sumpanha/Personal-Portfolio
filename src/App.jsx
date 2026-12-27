import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { SoundProvider } from './context/SoundContext'
import { ThemeProvider } from './context/ThemeContext'
import { AchievementProvider } from './context/AchievementContext'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import AboutSection from './components/About/AboutSection'
import ExperienceEducation from './components/Experience/ExperienceEducation'
import FolderShowcase from './components/Experience/FolderShowcase'
import PortfolioSection from './components/Projects/PortfolioSection'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import ScrollProgress from './components/UI/ScrollProgress'
import ScrollToTop from './components/UI/ScrollToTop'
import AchievementToaster from './components/UI/AchievementToaster'
import PixelCompanion from './components/Companion/PixelCompanion'
import SmoothScroll from './components/UI/SmoothScroll'
import SwordCursor from './components/UI/SwordCursor'
import { PixelGrassDivider } from './components/Pixel/PixelScenery'

function App() {
  const [activePortfolioTab, setActivePortfolioTab] = useState('projects')
  const [projectCategory, setProjectCategory] = useState('all')

  const handleJumpToProjects = () => {
    setActivePortfolioTab('projects')
    setProjectCategory('all')
  }

  const handleSelectExperienceCategory = (category) => {
    setActivePortfolioTab('projects')
    setProjectCategory(category || 'all')
  }

  const handleSelectFolderTab = (tabId) => {
    setActivePortfolioTab(tabId || 'projects')
    if (tabId === 'projects') {
      setProjectCategory('all')
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <SoundProvider>
          <ThemeProvider>
            <AchievementProvider>
              <div className="themed-section relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
                <SmoothScroll />
                <ScrollProgress />
                <Navbar />

                <main className="relative z-10">
                  <Hero />
                  <AboutSection onJumpToProjects={handleJumpToProjects} />
                  <div className="mx-auto max-w-5xl px-6">
                    <PixelGrassDivider />
                  </div>
                  <ExperienceEducation
                    onSelectExperienceCategory={handleSelectExperienceCategory}
                  />
                  <FolderShowcase onSelectTab={handleSelectFolderTab} />
                  <div className="mx-auto max-w-5xl px-6">
                    <PixelGrassDivider />
                  </div>
                  <PortfolioSection
                    activeTab={activePortfolioTab}
                    onTabChange={setActivePortfolioTab}
                    activeCategory={projectCategory}
                    onCategoryChange={setProjectCategory}
                  />
                  <div className="mx-auto max-w-5xl px-6">
                    <PixelGrassDivider />
                  </div>
                  <Contact />
                  <Footer />
                </main>

                <PixelCompanion />
                <ScrollToTop />
                <AchievementToaster />
                <SwordCursor />
              </div>
            </AchievementProvider>
          </ThemeProvider>
        </SoundProvider>
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App
