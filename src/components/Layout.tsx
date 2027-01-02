// W3Schools-style frame:
//   dark top bar  → 5 subjects (see data/sections.ts)
//   left sidebar  → the ordered chapter list of the current subject (drawer on phones)
//   page          → one topic per page, with ❮ Previous / Next ❯
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useStore, type UiLang } from '../lib/store'
import { Bi, T, useT } from '../lib/i18n'
import type { MyData } from '../lib/my'
import { PAID } from '../lib/paid'
import { sectionFor, sections, type Section } from '../data/sections'
import Icon from './Icon'
import SettingsDialog from './SettingsDialog'
import ErrorBoundary from './ErrorBoundary'
import SoundPop from './SoundPop'
import WordCard from './WordCard'
import WritingPad from './WritingPad'

const LANGS: { v: UiLang; label: string }[] = [
  { v: 'en', label: 'EN' },
  { v: 'np', label: 'ने' },
  { v: 'both', label: 'EN+ने' },
]

/** The learner's own sections and the sub-sections of the open one, added to the fixed menu. */
function withMine(section: Section, my: MyData, pathname: string): Section {
  if (section.id !== 'my') return section
  const subs = (path: string) => (pathname === path ? my.subs.filter((s) => `/my/${s.section}` === path).map((s) => ({ path: `${path}?sub=${s.id}`, en: `↳ ${s.title}`, np: `↳ ${s.title}` })) : [])
  const fixed = section.groups.slice(0, -1)
  const ready = section.groups[section.groups.length - 1]
  const own = my.sections.map((s) => ({ path: `/my/${s.id}`, en: `${s.icon} ${s.title}`, np: `${s.icon} ${s.title}` }))
  return {
    ...section,
    groups: [
      ...fixed,
      ...(own.length ? [{ en: 'My own sections', np: 'मेरा आफ्नै खण्ड', chapters: own.flatMap((c) => [c, ...subs(c.path)]) }] : []),
      { ...ready, chapters: ready.chapters.filter((c) => !my.hidden.includes(c.path.slice(4))).flatMap((c) => [c, ...subs(c.path)]) },
    ],
  }
}

function Sidebar({ section: fixed, onNavigate }: { section: Section; onNavigate?: () => void }) {
  const { pathname, search } = useLocation()
  const { my } = useStore()
  const section = withMine(fixed, my, pathname)
  const isActive = (path: string) => (path.includes('?') ? pathname + search === path : pathname === path && (!search || !section.groups.some((g) => g.chapters.some((c) => c.path === pathname + search))))
  // Levels: only the open level is listed topic by topic. The other levels show one line each.
  const level = pathname.split('/')[2]?.toUpperCase()
  const groups = section.id === 'levels' ? section.groups.filter((g) => !/^[AB]\d · /.test(g.en) || g.en.endsWith('· Start') || g.en.startsWith(`${level} · `)) : section.groups
  return (
    <nav aria-label={section.en} className="pb-10 text-[15px]">
      <Link to={section.home} onClick={onNavigate} className="block px-4 pb-2 pt-4 font-display text-lg font-bold">
        {section.icon} <Bi en={section.en} np={section.np} />
      </Link>
      {groups.map((g) => {
        const links = (
          <ul>
            {g.chapters.map((c) => {
              const active = isActive(c.path)
              return (
                <li key={c.path}>
                  <Link to={c.path} onClick={onNavigate} aria-current={active ? 'page' : undefined} className={`block px-4 py-2 leading-snug transition ${active ? 'bg-fr-blue font-semibold text-white' : 'hover:bg-fr-line/60'}`}>
                    <Bi en={c.en} np={c.np} />
                  </Link>
                </li>
              )
            })}
          </ul>
        )
        if (g.chapters.length === 1) return <div key={g.en}>{links}</div>
        const here = g.chapters.some((c) => isActive(c.path))
        return (
          <details key={`${g.en}${here}`} open={here} className="fold">
            <summary className="flex items-center gap-2 px-4 py-2 font-semibold leading-snug hover:bg-fr-line/60"><span className="min-w-0 flex-1"><Bi en={g.en} np={g.np} /></span><span className="fold-arrow text-xs text-fr-mute" aria-hidden="true">❯</span></summary>
            <div className="mb-2 ml-4 border-l-2 border-fr-line">{links}</div>
          </details>
        )
      })}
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
      {sections.filter((s) => !s.quiet).map((s) => {
        const active = section?.id === s.id
        return (
          <Link
            key={s.id}
            to={s.home}
            aria-current={active ? 'page' : undefined}
            className={`flex shrink-0 items-center justify-center gap-1.5 px-3 py-2 text-sm max-sm:flex-auto max-sm:px-1.5 font-semibold transition ${active ? 'bg-fr-blue text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
          >
            <span aria-hidden="true" className="max-sm:hidden">{s.icon}</span>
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
            <span className="font-display font-semibold max-[419px]:hidden"><T k="appShort" /></span>
          </Link>
          <nav className="hidden items-stretch self-stretch lg:flex" aria-label="Subjects">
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
        {/* Phone and tablet: subjects on their own row */}
        <nav className="scrollbar-none flex overflow-x-auto border-t border-white/10 lg:hidden" aria-label="Subjects">{tabs}</nav>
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
            <p>
              <Link to="/exam" className="hover:underline">TEF / TCF</Link> · <Link to="/learn" className="hover:underline"><T k="course" /></Link> ·{' '}
              <Link to="/tools" className="hover:underline"><Bi en="Practice" np="अभ्यास" /></Link>
            </p>
            {PAID && <p className="mt-3 text-sm"><a href="/welcome" data-account className="hover:underline">💳 <Bi en="My subscription" np="मेरो सदस्यता" /></a></p>}
            <p className="mt-3 text-sm"><Link to="/about" data-credit className="hover:underline"><Bi en="Created by Rupesh Chaulagain · About and contact" np="निर्माता: Rupesh Chaulagain · परिचय र सम्पर्क" /></Link></p>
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
      <SoundPop />
      <WordCard />
      <WritingPad />
    </div>
  )
}
