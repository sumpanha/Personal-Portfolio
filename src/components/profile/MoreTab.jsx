import { ChevronRight, Sparkles, TerminalSquare } from 'lucide-react'
import SpiritPortal from '../About/SpiritPortal'
import Guestbook from './Guestbook'
import { useUI } from '../../context/UIContext'
import Reveal from '../common/Reveal'

export default function MoreTab() {
  const { openTerminal } = useUI()

  return (
    <div className="tab-single">
      <Reveal as="section" className="fb-card fb-card-pad more-terminal-card">
        <div className="more-terminal-copy">
          <span className="more-terminal-icon" aria-hidden="true">
            <TerminalSquare size={22} />
          </span>
          <div>
            <h2 className="fb-section-title">Developer terminal</h2>
            <p className="meta-text">
              Prefer a keyboard? Type <code className="inline-code">help</code> to list projects,
              inspect skills, check contact details, or switch the theme from a tiny shell.
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={openTerminal}>
          <TerminalSquare size={16} aria-hidden="true" />
          Open terminal
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </Reveal>

      <Reveal as="section" delay={0.08} className="fb-card fb-card-pad spirit-card">
        <div className="card-head-row">
          <div>
            <h2 className="fb-section-title">
              <Sparkles size={18} className="title-icon" aria-hidden="true" />
              Spirit portal
            </h2>
            <p className="meta-text">
              Anime characters whose craft and determination inspire how I build.
            </p>
          </div>
        </div>
        <div className="spirit-embed">
          <SpiritPortal />
        </div>
      </Reveal>

      <Guestbook />
    </div>
  )
}
