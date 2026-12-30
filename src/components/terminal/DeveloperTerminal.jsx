import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import Modal from '../common/Modal'
import { useUI } from '../../context/UIContext'
import { useThemeMode } from '../../hooks/useThemeMode'
import { GITHUB_PROFILE_URL, useGitHub } from '../../hooks/useGitHub'
import { EDUCATION, EXPERIENCE, PROFILE } from '../../data/profile'
import { PROJECT_CARDS, getProjectById } from '../../data/projectShowcase'
import { SKILL_GROUPS } from '../../data/skills'
import { THEME_MODES } from '../../context/ThemeContext'
import resumePdf from '../../assets/resume/SUMPANHA.pdf'

const PROMPT = 'panha@portfolio:~$'

const BANNER = [
  '  ____   _   _  _  _ _  _  ___      ___  ___ _____   __',
  ' |  _ \\ /_\\ | \\| |/ \\| || |/ _ \\ ___|   \\| __| \\ \\ / /',
  ' |  _// _ \\| .` |  \\| __ | (_) |___| |) | _||  \\ V / ',
  ' |_| /_/ \\_\\_|\\_|_/\\_|_||_|\\___/    |___/|___|   \\_/  ',
].join('\n')

const QUICK_COMMANDS = ['help', 'projects', 'skills', 'contact', 'activity', 'theme']

const out = (text) => ({ kind: 'out', text })
const muted = (text) => ({ kind: 'muted', text })
const error = (text) => ({ kind: 'error', text })
const link = (label, href) => ({ kind: 'link', text: label, href })
const success = (text) => ({ kind: 'success', text })

export default function DeveloperTerminal() {
  const { terminalOpen, closeTerminal, openProject, goToActivity } = useUI()
  const { mode, resolvedTheme, setMode } = useThemeMode()
  const { total, contributionsSource } = useGitHub()
  const lineIdRef = useRef(0)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  const [lines, setLines] = useState(() => [
    { id: 'welcome-banner', kind: 'banner', text: BANNER },
    {
      id: 'welcome-msg',
      kind: 'muted',
      text: "Interactive portfolio terminal. Type 'help' to see available commands.",
    },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  useEffect(() => {
    if (!terminalOpen) return undefined
    const timer = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true })
    }, 70)
    return () => window.clearTimeout(timer)
  }, [terminalOpen])

  useEffect(() => {
    if (!terminalOpen) return
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines, terminalOpen])

  const runCommand = (rawInput) => {
    const raw = rawInput.trim()
    if (!raw) return
    lineIdRef.current += 1
    const commandLine = { id: `cmd-${lineIdRef.current}`, kind: 'cmd', text: raw }

    const [nameToken, ...args] = raw.split(/\s+/)
    const command = nameToken.toLowerCase()
    const arg = args.join(' ').replace(/^['"]|['"]$/g, '')

    const echoAnd = (newLines) => {
      setLines((prev) => [
        ...prev,
        commandLine,
        ...newLines.map((line) => {
          lineIdRef.current += 1
          return { ...line, id: `line-${lineIdRef.current}` }
        }),
      ])
    }

    setHistory((prev) => [...prev, raw])
    setHistoryIndex(-1)

    switch (command) {
      case 'clear':
        setLines([])
        return
      case 'exit':
        closeTerminal()
        return
      case 'help':
        echoAnd([
          out('Available commands:'),
          muted('  help            show this list'),
          muted('  whoami          short introduction'),
          muted('  about           bio and current status'),
          muted('  skills          skills grouped by area'),
          muted('  projects        list all projects with ids'),
          muted('  ls              list project ids only'),
          muted('  cat <id>        show project details and links'),
          muted('  open <id>       open a project case study'),
          muted('  experience      experience timeline'),
          muted('  education       education timeline'),
          muted('  github          GitHub profile and contributions'),
          muted('  activity        open the developer activity view'),
          muted('  contact         email and social links'),
          muted('  resume          open the CV PDF in a new tab'),
          muted('  theme [mode]    show or set appearance (light|dark|auto)'),
          muted('  banner          print the panha.dev banner'),
          muted('  clear           clear the terminal'),
          muted('  exit            close the terminal'),
        ])
        return
      case 'whoami':
        echoAnd([
          out(`${PROFILE.name} — ${PROFILE.role}`),
          muted(`${PROFILE.occupation}`),
          muted(`${PROFILE.location} · ${PROFILE.university} · ${PROFILE.studyPeriod}`),
          muted(`Status: ${PROFILE.status}`),
        ])
        return
      case 'about':
        echoAnd([
          out(PROFILE.shortBio),
          muted(PROFILE.bio),
          muted(`Currently: ${PROFILE.status}`),
        ])
        return
      case 'skills':
        echoAnd([
          out('Skills by area:'),
          ...SKILL_GROUPS.map((group) =>
            out(`  ${group.key.padEnd(9)} ${group.skills.join(', ')}`),
          ),
        ])
        return
      case 'projects':
        echoAnd([
          out(`Projects (${PROJECT_CARDS.length}) — use 'cat <id>' or 'open <id>':`),
          ...PROJECT_CARDS.map((project) =>
            out(
              `  ${project.id.padEnd(18)} ${project.title} [${project.category}]${
                project.year ? ` · ${project.year}` : ''
              }`,
            ),
          ),
        ])
        return
      case 'ls':
        echoAnd([out(PROJECT_CARDS.map((project) => project.id).join('  ') + '  about  resume')])
        return
      case 'cat': {
        if (!arg) {
          echoAnd([error("cat: missing file name — try 'ls'")])
          return
        }
        if (arg === 'about') {
          echoAnd([out(PROFILE.bio)])
          return
        }
        if (arg === 'resume') {
          echoAnd([muted('resume: SUMPANHA.pdf — run "resume" to open it in a new tab.')])
          return
        }
        const project = getProjectById(arg)
        if (!project) {
          echoAnd([error(`cat: ${arg}: no such project — try 'ls'`)])
          return
        }
        const projectLines = [
          out(`${project.title} — ${project.description}`),
          muted(`tech: ${project.tech.join(', ')}`),
          ...(project.highlights?.length
            ? project.highlights.slice(0, 4).map((item) => muted(`  · ${item}`))
            : []),
          ...(project.github
            ? [link(`repo: ${project.github}`, project.github)]
            : []),
          ...(project.demo ? [link(`demo: ${project.demo}`, project.demo)] : []),
          muted(`Run "open ${project.id}" to read the full case study.`),
        ]
        echoAnd(projectLines)
        return
      }
      case 'open': {
        if (!arg) {
          echoAnd([error("open: missing project id — try 'ls'")])
          return
        }
        const project = getProjectById(arg)
        if (!project) {
          echoAnd([error(`open: ${arg}: no such project — try 'ls'`)])
          return
        }
        openProject(project.id)
        closeTerminal()
        return
      }
      case 'experience':
        echoAnd([
          out('Experience:'),
          ...EXPERIENCE.flatMap((entry) => [
            out(`  ${entry.role} — ${entry.org} (${entry.period})`),
            muted(`    ${entry.detail}`),
          ]),
        ])
        return
      case 'education':
        echoAnd([
          out('Education:'),
          ...EDUCATION.flatMap((entry) => [
            out(`  ${entry.school} — ${entry.program} (${entry.period})`),
            muted(`    ${entry.detail} · ${entry.location}`),
          ]),
        ])
        return
      case 'github':
        echoAnd([
          out(`GitHub: ${GITHUB_PROFILE_URL}`),
          link(PROFILE.githubHandle, GITHUB_PROFILE_URL),
          muted(
            `Contributions in the last year: ${total.toLocaleString()} (${
              contributionsSource === 'live' ? 'live from GitHub' : 'GitHub snapshot'
            })`,
          ),
          muted("Run 'activity' to open the full developer activity view."),
        ])
        return
      case 'activity':
        goToActivity()
        closeTerminal()
        return
      case 'contact':
        echoAnd([
          out(`Email: ${PROFILE.email}`),
          link(`mailto:${PROFILE.email}`, `mailto:${PROFILE.email}`),
          link(`GitHub: ${PROFILE.github}`, PROFILE.github),
          link(`LinkedIn: ${PROFILE.linkedin}`, PROFILE.linkedin),
          link(`TikTok: ${PROFILE.tiktok}`, PROFILE.tiktok),
        ])
        return
      case 'resume':
        window.open(resumePdf, '_blank', 'noopener,noreferrer')
        echoAnd([success('Opened SUMPANHA.pdf in a new tab.')])
        return
      case 'theme': {
        const target = args[0]?.toLowerCase()
        if (!target) {
          echoAnd([
            out(`Appearance: ${mode} (currently ${resolvedTheme})`),
            muted(`Usage: theme ${THEME_MODES.join('|')}`),
          ])
          return
        }
        if (!THEME_MODES.includes(target)) {
          echoAnd([error(`theme: unknown mode '${target}' — use ${THEME_MODES.join(', ')}`)])
          return
        }
        setMode(target)
        echoAnd([success(`Appearance set to ${target}.`)])
        return
      }
      case 'banner':
        echoAnd([{ kind: 'banner', text: BANNER }, out(`${PROFILE.brand} — ${PROFILE.role}`)])
        return
      default:
        echoAnd([error(`command not found: ${command} — type 'help' for commands`)])
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = input
    setInput('')
    runCommand(value)
    inputRef.current?.focus()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      const nextIndex =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInput(history[nextIndex])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex === -1) return
      const nextIndex = historyIndex + 1
      if (nextIndex >= history.length) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(nextIndex)
        setInput(history[nextIndex])
      }
    }
  }

  return (
    <Modal
      open={terminalOpen}
      onClose={closeTerminal}
      size="lg"
      hideClose
      label="Developer terminal"
      panelClassName="terminal-panel"
    >
      <div className="terminal" onClick={() => inputRef.current?.focus()}>
        <header className="terminal-head">
          <div className="terminal-dots" aria-hidden="true">
            <span className="terminal-dot terminal-dot-red" />
            <span className="terminal-dot terminal-dot-yellow" />
            <span className="terminal-dot terminal-dot-green" />
          </div>
          <span className="terminal-title">panha@portfolio — zsh</span>
          <button
            type="button"
            className="terminal-close"
            onClick={closeTerminal}
            aria-label="Close terminal"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </header>

        <div className="terminal-body no-scrollbar" ref={bodyRef} aria-live="polite">
          {lines.map((line) => {
            if (line.kind === 'banner') {
              return (
                <pre key={line.id} className="term-line term-line-banner">
                  {line.text}
                </pre>
              )
            }
            if (line.kind === 'cmd') {
              return (
                <div key={line.id} className="term-line term-line-cmd">
                  <span className="term-prompt">{PROMPT}</span>
                  <span>{line.text}</span>
                </div>
              )
            }
            if (line.kind === 'link') {
              return (
                <div key={line.id} className="term-line term-line-link">
                  <a href={line.href} target="_blank" rel="noreferrer">
                    {line.text}
                  </a>
                </div>
              )
            }
            return (
              <div key={line.id} className={`term-line term-line-${line.kind}`}>
                {line.text}
              </div>
            )
          })}
        </div>

        <form className="terminal-form" onSubmit={handleSubmit}>
          <label htmlFor="terminal-input" className="term-prompt">
            {PROMPT}
          </label>
          <input
            ref={inputRef}
            id="terminal-input"
            className="terminal-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            aria-label="Terminal command input"
            placeholder="type a command…"
          />
        </form>

        <div className="terminal-quick" aria-label="Quick commands">
          {QUICK_COMMANDS.map((command) => (
            <button
              key={command}
              type="button"
              className="terminal-chip"
              onClick={(event) => {
                event.stopPropagation()
                runCommand(command)
                inputRef.current?.focus()
              }}
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  )
}
