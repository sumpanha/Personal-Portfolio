import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  Briefcase,
  CornerDownLeft,
  FolderKanban,
  GraduationCap,
  Hash,
  Search,
  X,
} from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { searchSite, SEARCH_TYPE_LABELS } from '../../data/searchIndex'
import { SkillIcon } from '../../utils/techIcons'

const SUGGESTIONS = ['Edunity', 'Spring Boot', 'Java', 'Photos', 'GitHub activity']

function ResultIcon({ item }) {
  if (item.type === 'skill') {
    return (
      <span className="search-result-icon">
        <SkillIcon name={item.title} size={15} />
      </span>
    )
  }
  const Icon =
    item.type === 'project'
      ? FolderKanban
      : item.type === 'experience'
        ? Briefcase
        : item.type === 'education'
          ? GraduationCap
          : item.action?.kind === 'activity'
            ? Activity
            : Hash
  return (
    <span className="search-result-icon">
      <Icon size={15} aria-hidden="true" />
    </span>
  )
}

export default function SearchBox({
  autoFocus = false,
  onDismiss = null,
  inputRef: externalInputRef = null,
  className = '',
  id = 'site-search',
}) {
  const ui = useUI()
  const containerRef = useRef(null)
  const localInputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const results = useMemo(() => searchSite(query, 8), [query])
  const trimmed = query.trim()
  const panelOpen = focused

  useEffect(() => {
    if (autoFocus) {
      const timer = window.setTimeout(() => {
        localInputRef.current?.focus()
      }, 30)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [autoFocus])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!panelOpen) return undefined
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setFocused(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [panelOpen])

  const assignInputRef = (node) => {
    localInputRef.current = node
    if (externalInputRef) externalInputRef.current = node
  }

  const runAction = (action) => {
    if (!action) return
    setQuery('')
    setFocused(false)
    localInputRef.current?.blur()
    if (action.kind === 'project') ui.openProject(action.projectId)
    else if (action.kind === 'skill') ui.filterBySkill(action.skill)
    else if (action.kind === 'activity') ui.goToActivity()
    else if (action.kind === 'home') ui.goHome()
    else if (action.kind === 'tab') ui.goToTab(action.tab, { scroll: true })
    if (onDismiss) onDismiss()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setFocused(false)
      localInputRef.current?.blur()
      if (onDismiss) onDismiss()
      return
    }
    if (!trimmed || results.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (index - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const item = results[activeIndex] || results[0]
      if (item) runAction(item.action)
    }
  }

  return (
    <div
      ref={containerRef}
      className={`search-box ${className}`}
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget)) {
          setFocused(false)
        }
      }}
    >
      <div className="search-field">
        <Search size={16} className="search-field-icon" aria-hidden="true" />
        <input
          ref={assignInputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={panelOpen}
          aria-controls={`${id}-panel`}
          aria-autocomplete="list"
          aria-label="Search projects, skills and pages"
          autoComplete="off"
          spellCheck="false"
          className="search-input"
          placeholder="Search projects, skills…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
        />
        {query ? (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery('')
              localInputRef.current?.focus()
            }}
          >
            <X size={14} aria-hidden="true" />
          </button>
        ) : (
          <kbd className="search-kbd" aria-hidden="true">
            ⌘K
          </kbd>
        )}
      </div>

      {panelOpen && (
        <div className="search-panel" id={`${id}-panel`} role="listbox" aria-label="Search results">
          {!trimmed ? (
            <div className="search-suggestions">
              <p className="search-panel-label">Quick search</p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="chip search-suggestion"
                    onClick={() => {
                      setQuery(suggestion)
                      localInputRef.current?.focus()
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <p className="search-panel-hint">
                Search projects, skills, experience, education and pages.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="search-no-results">
              <p className="text-sm font-semibold">No matches for “{trimmed}”</p>
              <p className="meta-text mt-1">
                Try a project name, a technology like Java or React, or a page like Photos.
              </p>
            </div>
          ) : (
            <>
              <ul className="search-results">
                {results.map((item, index) => (
                  <li key={item.id} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={index === activeIndex}
                      className={`search-result ${index === activeIndex ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => runAction(item.action)}
                    >
                      <ResultIcon item={item} />
                      <span className="search-result-text">
                        <span className="search-result-title">{item.title}</span>
                        <span className="search-result-subtitle">{item.subtitle}</span>
                      </span>
                      <span className="search-result-type">
                        {SEARCH_TYPE_LABELS[item.type] || 'Result'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="search-panel-footer" aria-hidden="true">
                <span>
                  <kbd>↑</kbd>
                  <kbd>↓</kbd> navigate
                </span>
                <span>
                  <kbd>
                    <CornerDownLeft size={10} />
                  </kbd>
                  open
                </span>
                <span>
                  <kbd>esc</kbd> close
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
