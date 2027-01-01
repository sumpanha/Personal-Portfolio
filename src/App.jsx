import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import { UIProvider, useUI } from './context/UIContext'
import { useThemeMode } from './hooks/useThemeMode'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Toast from './components/common/Toast'
import ScrollProgress from './components/common/ScrollProgress'
import LoadingScreen from './components/common/LoadingScreen'
import ProfileHeader from './components/profile/ProfileHeader'
import ProfileTabs from './components/profile/ProfileTabs'
import Timeline from './components/profile/Timeline'
import AboutTab from './components/profile/AboutTab'
import ProjectsTab from './components/profile/ProjectsTab'
import ExperienceTab from './components/profile/ExperienceTab'
import PhotosTab from './components/profile/PhotosTab'
import MoreTab from './components/profile/MoreTab'
import CaseStudyModal from './components/profile/CaseStudyModal'
import ActivityView from './components/activity/ActivityView'
import MessengerWindow from './components/contact/MessengerWindow'
import DeveloperTerminal from './components/terminal/DeveloperTerminal'

function ProfilePanel() {
  const { tab } = useUI()
  const reduce = useReducedMotion()
  return (
    <div
      id="profile-panel"
      role="tabpanel"
      aria-labelledby={`profile-tab-${tab}`}
      className="profile-panel"
    >
      <motion.div
        key={tab}
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        {tab === 'posts' && <Timeline />}
        {tab === 'about' && <AboutTab />}
        {tab === 'projects' && <ProjectsTab />}
        {tab === 'experience' && <ExperienceTab />}
        {tab === 'photos' && <PhotosTab />}
        {tab === 'more' && <MoreTab />}
      </motion.div>
    </div>
  )
}

function AppShell() {
  const { view } = useUI()
  const { shift } = useThemeMode()

  return (
    <div className="app-root">
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />

      <main className="app-main">
        {view === 'activity' ? (
          <ActivityView />
        ) : (
          <>
            <ProfileHeader />
            <ProfileTabs />
            <ProfilePanel />
          </>
        )}
      </main>

      <Footer />

      <CaseStudyModal />
      <Toast />
      <MessengerWindow />
      <DeveloperTerminal />

      {shift && (
        <div
          key={shift.id}
          className={`theme-veil theme-veil-${shift.direction}`}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ThemeProvider>
          <UIProvider>
            <AppShell />
          </UIProvider>
        </ThemeProvider>
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App
