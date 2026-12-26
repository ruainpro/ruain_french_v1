// W3Schools-style frame:
//   dark top bar  → 3 subjects (TEF / TCF · French Course · Practice & Tools)
//   left sidebar  → the ordered chapter list of the current subject (drawer on phones)
//   page          → one topic per page, with ❮ Previous / Next ❯
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useStore, type UiLang } from '../lib/store'
import { Bi, T, useT } from '../lib/i18n'
import { sectionFor, sections, type Section } from '../data/sections'
import Icon from './Icon'
import SettingsDialog from './SettingsDialog'
import ErrorBoundary from './ErrorBoundary'
import WritingPad from './WritingPad'

const LANGS: { v: UiLang; label: string }[] = [
  { v: 'en', label: 'EN' },
  { v: 'np', label: 'ने' },
  { v: 'both', label: 'EN+ने' },
]

function Sidebar({ section, onNavigate }: { section: Section; onNavigate?: () => void }) {
  const { pathname, search } = useLocation()
  const isActive = (path: string) => (path.includes('?') ? pathname + search === path : pathname === path && (!search || !section.groups.some((g) => g.chapters.some((c) => c.path === pathname + search))))
  return (
    <nav aria-label={section.en} className="pb-10 text-[15px]">
      <Link to={section.home} onClick={onNavigate} className="block px-4 pb-2 pt-4 font-display text-lg font-bold">
        {section.icon} <Bi en={section.en} np={section.np} />
      </Link>
      {section.groups.map((g) => (
        <div key={g.en} className="mt-3">
          <div className="px-4 pb-1 text-xs font-bold uppercase tracking-wide text-fr-mute"><Bi en={g.en} np={g.np} /></div>
          <ul>
            {g.chapters.map((c) => {
              const active = !c.soon && isActive(c.path)
              return (
                <li key={c.path}>
                  {c.soon ? (
                    <span className="flex items-center gap-2 px-4 py-1.5 text-fr-mute/70">
                      <span className="min-w-0 flex-1 leading-snug"><Bi en={c.en} np={c.np} /></span>
                      <span className="rounded bg-fr-line/70 px-1.5 text-[10px] font-semibold uppercase">soon</span>
                    </span>
                  ) : (
                    <Link
                      to={c.path}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={`block px-4 py-1.5 leading-snug transition ${active ? 'bg-fr-blue font-semibold text-white' : 'hover:bg-fr-line/60'}`}
                    >
                      <Bi en={c.en} np={c.np} />
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

export default function Layout() {
  const { prefs, setPref } = useStore()
  const t = useT()
  const [settings, setSettings] = useState(false)
  const [menu, setMenu] = useState(false)
  const { pathname, search } = useLocation()
  const section = sectionFor(pathname)

  // New page → back to the top (drawer links close the drawer themselves)
  // Braces matter: new browsers make scrollTo() return a Promise, and React would treat it as a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, search])
  useEffect(() => {
    document.documentElement.lang = prefs.uiLang === 'np' ? 'ne' : 'en'
  }, [prefs.uiLang])
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
  }, [menu])

  const tabs = (
    <>
      {sections.map((s) => {
        const active = section?.id === s.id
        return (
          <Link
            key={s.id}
            to={s.home}
            aria-current={active ? 'page' : undefined}
            className={`flex shrink-0 items-center gap-1.5 px-3 py-2 text-sm font-semibold transition ${active ? 'bg-fr-blue text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
          >
            <span aria-hidden="true">{s.icon}</span>
            <Bi en={s.en} np={s.np} />
          </Link>
        )
      })}
    </>
  )

  return (
    <div className="min-h-dvh bg-surface">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-2">Skip to content</a>

      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-bar pt-[env(safe-area-inset-top)] text-white print:hidden">
        <div className="flex h-14 items-center gap-1 px-2 sm:px-4">
          {section && (
            <button onClick={() => setMenu(true)} className="grid size-10 place-items-center rounded-lg hover:bg-white/10 lg:hidden" aria-label="Menu">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          )}
          <Link to="/" className="mr-2 flex shrink-0 items-center gap-2 pl-1">
            <span className="grid size-8 place-items-center rounded-lg bg-fr-blue font-display text-xs font-bold" aria-hidden="true">FR</span>
            <span className="font-display font-semibold"><T k="appShort" /></span>
          </Link>
          <nav className="hidden items-stretch self-stretch md:flex" aria-label="Subjects">
            <span className="flex items-stretch [&>a]:px-4">{tabs}</span>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex rounded-lg bg-white/10 p-0.5 text-xs font-semibold" role="group" aria-label={t('interfaceLang')}>
              {LANGS.map((l) => (
                <button
                  key={l.v}
                  onClick={() => setPref('uiLang', l.v)}
                  aria-pressed={prefs.uiLang === l.v}
                  className={`min-h-8 rounded-md px-2 ${l.v !== 'en' ? 'font-np' : ''} ${prefs.uiLang === l.v ? 'bg-white text-ink' : 'text-white/75 hover:text-white'}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setPref('slow', !prefs.slow)}
              aria-pressed={prefs.slow}
              title={t('slowVoice')}
              aria-label={t('slowVoice')}
              className={`grid size-10 place-items-center rounded-lg text-lg ${prefs.slow ? 'bg-white/20' : 'hover:bg-white/10'}`}
            >
              🐢
            </button>
            <button onClick={() => setSettings(true)} aria-label={t('settings')} title={t('settings')} className="grid size-10 place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white">
              <Icon name="gear" />
            </button>
          </div>
        </div>
        {/* Phone: subjects on their own row */}
        <nav className="scrollbar-none flex overflow-x-auto border-t border-white/10 md:hidden" aria-label="Subjects">{tabs}</nav>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        {section && (
          <aside className="sticky top-[calc(env(safe-area-inset-top)+3.5rem)] hidden h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] w-64 shrink-0 overflow-y-auto bg-fr-soft lg:block print:!hidden">
            <Sidebar section={section} />
          </aside>
        )}

        <div id="main" className="min-w-0 flex-1">
          <ErrorBoundary key={pathname}>
            <Outlet />
          </ErrorBoundary>
          <footer className="border-t border-fr-line px-4 py-8 text-center text-xs text-fr-mute print:hidden">
            <p><T k="voiceHelp" stack /></p>
            <p className="mt-3">
              <Link to="/exam" className="hover:underline">TEF / TCF</Link> · <Link to="/learn" className="hover:underline"><T k="course" /></Link> ·{' '}
              <Link to="/tools" className="hover:underline"><Bi en="Practice & Tools" np="अभ्यास र उपकरण" /></Link>
            </p>
          </footer>
        </div>
      </div>

      {/* Phone drawer */}
      {section && menu && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button className="absolute inset-0 bg-black/40" onClick={() => setMenu(false)} aria-label={t('close')} />
          <aside className="animate-slide-up absolute inset-y-0 left-0 w-[85%] max-w-xs overflow-y-auto bg-fr-soft pt-[env(safe-area-inset-top)] shadow-2xl">
            <div className="flex justify-end p-2">
              <button onClick={() => setMenu(false)} className="grid size-10 place-items-center rounded-lg hover:bg-fr-line" aria-label={t('close')}>
                <Icon name="close" />
              </button>
            </div>
            <Sidebar section={section} onNavigate={() => setMenu(false)} />
          </aside>
        </div>
      )}

      <SettingsDialog open={settings} onClose={() => setSettings(false)} />
      <WritingPad />
    </div>
  )
}
