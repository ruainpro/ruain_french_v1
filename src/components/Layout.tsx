// App frame: top bar, course sidebar (desktop), bottom tab bar (phone), settings dialog.
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { dueWords, useStore, type UiLang } from '../lib/store'
import { T, useT, type Key } from '../lib/i18n'
import Icon, { type IconName } from './Icon'
import CourseTree from './CourseTree'
import SettingsDialog from './SettingsDialog'

const NAV: { to: string; icon: IconName; k: Key }[] = [
  { to: '/', icon: 'home', k: 'home' },
  { to: '/course', icon: 'book', k: 'course' },
  { to: '/practice', icon: 'target', k: 'practice' },
  { to: '/notes', icon: 'note', k: 'notebook' },
  { to: '/words', icon: 'star', k: 'myWords' },
]

const LANGS: { v: UiLang; label: string }[] = [
  { v: 'en', label: 'EN' },
  { v: 'np', label: 'ने' },
  { v: 'both', label: 'EN+ने' },
]

export default function Layout() {
  const { prefs, setPref, words } = useStore()
  const t = useT()
  const [settings, setSettings] = useState(false)
  const { pathname } = useLocation()
  const due = dueWords(words).length

  useEffect(() => window.scrollTo(0, 0), [pathname])
  useEffect(() => {
    document.documentElement.lang = prefs.uiLang === 'np' ? 'ne' : 'en'
  }, [prefs.uiLang])

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-2">Skip to content</a>
      <header className="sticky top-0 z-30 print:hidden bg-fr-deep pt-[env(safe-area-inset-top)] text-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-2 px-4">
          <Link to="/" className="mr-auto flex items-center gap-2 font-display text-lg font-semibold">
            <span className="flex h-5 w-7 overflow-hidden rounded-sm" aria-hidden="true">
              <span className="flex-1 bg-[#2a4bc0]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#e1263b]" />
            </span>
            <span className="hidden sm:inline">Mon cours de français</span>
            <span className="sm:hidden">Français</span>
          </Link>
          <div className="flex rounded-lg bg-white/10 p-0.5 text-xs font-semibold" role="group" aria-label={t('interfaceLang')}>
            {LANGS.map((l) => (
              <button
                key={l.v}
                onClick={() => setPref('uiLang', l.v)}
                aria-pressed={prefs.uiLang === l.v}
                className={`min-h-8 rounded-md px-2 ${l.v !== 'en' ? 'font-np' : ''} ${prefs.uiLang === l.v ? 'bg-white text-fr-deep' : 'text-white/80 hover:text-white'}`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setPref('slow', !prefs.slow)}
            aria-pressed={prefs.slow}
            title={t('slowVoice')}
            className={`flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold ${prefs.slow ? 'bg-fr-red' : 'bg-white/10 hover:bg-white/20'}`}
          >
            🐢 <T k="slowVoice" className="hidden md:inline" />
          </button>
          <button onClick={() => setSettings(true)} aria-label={t('settings')} title={t('settings')} className="grid size-10 place-items-center rounded-lg hover:bg-white/10">
            <Icon name="gear" />
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[90rem]">
        {/* Desktop sidebar */}
        <aside className="sticky top-[calc(env(safe-area-inset-top)+3.5rem)] hidden print:!hidden h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] w-72 shrink-0 flex-col border-r border-fr-line lg:flex">
          <nav className="space-y-0.5 p-3">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) => `flex min-h-10 items-center gap-3 rounded-xl px-3 font-semibold ${isActive ? 'bg-fr-blue text-white' : 'text-fr-mute hover:bg-fr-soft hover:text-ink'}`}
              >
                <Icon name={n.icon} />
                <T k={n.k} className="flex-1" />
                {n.to === '/words' && due > 0 && <span className="rounded-full bg-fr-red px-2 text-xs text-white">{due}</span>}
              </NavLink>
            ))}
            <NavLink
              to="/lists"
              className={({ isActive }) => `flex min-h-10 items-center gap-3 rounded-xl px-3 font-semibold ${isActive ? 'bg-fr-blue text-white' : 'text-fr-mute hover:bg-fr-soft hover:text-ink'}`}
            >
              <Icon name="list" />
              <T k="wordLists" className="flex-1" />
            </NavLink>
          </nav>
          <div className="mx-3 border-t border-fr-line" />
          <div className="flex-1 overflow-y-auto p-3">
            <CourseTree />
          </div>
        </aside>

        <div id="main" className="min-w-0 flex-1 pb-[calc(env(safe-area-inset-bottom)+5rem)] lg:pb-0">
          <Outlet />
          <footer className="px-4 py-8 text-center text-xs text-fr-mute print:hidden">
            <T k="voiceHelp" stack />
          </footer>
        </div>
      </div>

      {/* Phone bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-30 print:hidden border-t border-fr-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden" aria-label="Main">
        <div className="grid grid-cols-5">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) => `relative flex min-h-16 flex-col items-center justify-center gap-0.5 px-0.5 text-[10.5px] font-semibold leading-tight ${isActive ? 'text-fr-link' : 'text-fr-mute'}`}
            >
              {({ isActive }) => (
                <>
                  <span className={`grid h-7 w-11 place-items-center rounded-full ${isActive ? 'bg-fr-soft' : ''}`}>
                    <Icon name={n.icon} filled={isActive && n.icon === 'star'} />
                  </span>
                  <T k={n.k} stack className="text-center" />
                  {n.to === '/words' && due > 0 && <span className="absolute right-[18%] top-1.5 rounded-full bg-fr-red px-1.5 text-[10px] text-white">{due}</span>}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <SettingsDialog open={settings} onClose={() => setSettings(false)} />
    </div>
  )
}
