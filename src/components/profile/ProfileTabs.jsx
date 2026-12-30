import { motion } from 'framer-motion'
import { PROFILE_TABS, useUI } from '../../context/UIContext'
import { PROJECT_CARDS } from '../../data/projectShowcase'

const COUNTS = {
  projects: PROJECT_CARDS.length,
}

export default function ProfileTabs() {
  const { tab, goToTab } = useUI()
  return (
    <div id="profile-tabs" className="fb-tabbar fb-card" role="tablist" aria-label="Profile sections">
      <div className="fb-tabbar-scroll no-scrollbar">
        {PROFILE_TABS.map((item) => {
          const active = tab === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`profile-tab-${item.id}`}
              aria-selected={active}
              aria-controls="profile-panel"
              className={`fb-tab ${active ? 'is-active' : ''}`}
              onClick={() => goToTab(item.id, { scroll: true })}
            >
              <span>{item.label}</span>
              {COUNTS[item.id] ? <span className="fb-tab-count">{COUNTS[item.id]}</span> : null}
              {active && (
                <motion.span
                  layoutId="profileTabIndicator"
                  className="fb-tab-indicator"
                  transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
