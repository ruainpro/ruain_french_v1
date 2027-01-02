// W3Schools-style frame:
//   dark top bar  → 5 subjects (see data/sections.ts)
//   left sidebar  → the ordered chapter list of the current subject (drawer on phones)
//   phone         → one slim bar at the top, and the main places in a bar at the bottom, where the thumb is
//   page          → one topic per page, with ❮ Previous / Next ❯
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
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
import { openWritingPad } from './UnitBlocks'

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

/** Phone: the five places at the bottom. « More » holds the rest. */
const PHONE_TABS = [
  { to: '/levels', icon: '🎯', en: 'Levels', np: 'स्तर', on: (p: string) => p.startsWith('/levels') },
  { to: '/pocket', icon: '⚡', en: 'Quick read', np: 'छिटो पढाइ', on: (p: string) => p === '/pocket' },
  { to: '/vocabulary', icon: '🔤', en: 'Words', np: 'शब्द', on: (p: string) => p.startsWith('/vocabulary') || p === '/words' },
  { to: '/my', icon: '📒', en: 'My learning', np: 'मेरो सिकाइ', on: (p: string) => p === '/my' || p.startsWith('/my/') },
]
const PHONE_MORE = [
  { to: '/exam', icon: '🍁', en: 'TEF / TCF', np: 'TEF / TCF' },
  { to: '/practice', icon: '🎮', en: 'Practice', np: 'अभ्यास' },
  { to: '/levels/review', icon: '🔁', en: 'Review today', np: 'आजको दोहोर्याइ' },
  { to: '/exam/3-months', icon: '📅', en: 'My plan', np: 'मेरो योजना' },
  { to: '/tools/progress', icon: '📈', en: 'Progress', np: 'प्रगति' },
  { to: '/', icon: '🏠', en: 'Home', np: 'गृहपृष्ठ' },
]

function PhoneBar({ onSettings }: { onSettings: () => void }) {
  const { pathname } = useLocation()
  const [more, setMore] = useState(false)
  const any = PHONE_TABS.some((x) => x.on(pathname))
  const cls = (on: boolean) => `flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold ${on ? 'text-fr-link' : 'text-fr-mute'}`
  const pill = (on: boolean) => `grid h-7 w-14 place-items-center rounded-full text-xl ${on ? 'bg-fr-blue/15' : ''}`
  const item = 'flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl bg-fr-soft p-2 text-center text-sm font-semibold active:scale-95'
  return (
    <>
      {more && (
        <div className="fixed inset-0 z-30 lg:hidden print:hidden" role="dialog" aria-modal="true" aria-label="More">
          <button type="button" className="absolute inset-0 bg-black/40" onClick={() => setMore(false)} aria-label="Close" />
          <div data-more-sheet className="animate-slide-up absolute inset-x-0 bottom-0 rounded-t-3xl bg-surface p-4 pb-[calc(var(--tabbar)+1rem)] shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-fr-line" />
            <div className="mx-auto grid max-w-xl grid-cols-3 gap-3">
              {PHONE_MORE.map((x) => <Link key={x.to} to={x.to} onClick={() => setMore(false)} className={item}><span className="text-3xl" aria-hidden="true">{x.icon}</span><Bi en={x.en} np={x.np} /></Link>)}
              <button type="button" onClick={() => { setMore(false); openWritingPad() }} className={item}><span className="text-3xl" aria-hidden="true">✍️</span><Bi en="Writing pad" np="लेख्ने कापी" /></button>
              <button type="button" data-settings onClick={() => { setMore(false); onSettings() }} className={item}><span className="text-3xl" aria-hidden="true">⚙️</span><Bi en="Settings" np="सेटिङ" /></button>
              <Link to="/about" onClick={() => setMore(false)} className={item}><span className="text-3xl" aria-hidden="true">👋</span><Bi en="About" np="परिचय" /></Link>
            </div>
          </div>
        </div>
      )}
      <nav data-phonebar aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 flex h-[var(--tabbar)] border-t border-fr-line bg-surface/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden print:hidden">
        {PHONE_TABS.map((x) => {
          const on = !more && x.on(pathname)
          return <Link key={x.to} to={x.to} onClick={() => { setMore(false); if (pathname === x.to) window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-current={on ? 'page' : undefined} className={cls(on)}><span className={pill(on)} aria-hidden="true">{x.icon}</span><span className="max-w-full truncate"><Bi en={x.en} np={x.np} /></span></Link>
        })}
        <button type="button" data-more-tab aria-expanded={more} onClick={() => setMore(!more)} className={cls(more || (!any && pathname !== '/'))}><span className={pill(more || (!any && pathname !== '/'))} aria-hidden="true">⋯</span><Bi en="More" np="थप" /></button>
      </nav>
    </>
  )
}

/** A new page opens at the top. Back returns to the place where you were reading. */
function useScrollMemory() {
  const { key, pathname, search } = useLocation()
  const type = useNavigationType()
  const seen = useRef(new Map<string, number>())
  const now = useRef(key)
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const keep = () => seen.current.set(now.current, window.scrollY)
    window.addEventListener('scroll', keep, { passive: true })
    return () => window.removeEventListener('scroll', keep)
  }, [])
  // Braces matter: new browsers make scrollTo() return a Promise, and React would treat it as a cleanup function.
  useLayoutEffect(() => {
    now.current = key
    window.scrollTo(0, type === 'POP' ? (seen.current.get(key) ?? 0) : 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, search])
}

export default function Layout() {
  const { prefs, setPref } = useStore()
  const t = useT()
  const [settings, setSettings] = useState(false)
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const section = sectionFor(pathname)
  const place = PHONE_TABS.find((x) => x.to === pathname)
  useScrollMemory()
  /** Installed on an iPhone there is no browser Back button */
  const back = () => { if (window.history.state?.idx > 0) navigate(-1); else navigate(section?.home ?? '/') }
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
            className={`flex shrink-0 items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold transition ${active ? 'bg-fr-blue text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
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
        <div className="flex h-14 items-center gap-1 pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] sm:px-4">
          {section && (
            <button onClick={() => setMenu(true)} className="grid size-11 place-items-center rounded-lg hover:bg-white/10 lg:hidden" aria-label="Menu">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          )}
          {pathname !== '/' && !place && pathname !== section?.home && (
            <button type="button" data-back onClick={back} className="grid size-11 place-items-center rounded-lg text-xl hover:bg-white/10 lg:hidden" aria-label="Back">❮</button>
          )}
          <span className="min-w-0 flex-1 truncate pl-1 font-display font-semibold lg:hidden">{place ? <Bi en={place.en} np={place.np} /> : section ? <Bi en={section.en} np={section.np} /> : <T k="appShort" />}</span>
          <Link to="/" className="mr-2 hidden shrink-0 items-center gap-2 pl-1 lg:flex">
            <span className="grid size-8 place-items-center rounded-lg bg-fr-blue font-display text-xs font-bold" aria-hidden="true">FR</span>
            <span className="font-display font-semibold"><T k="appShort" /></span>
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
                  className={`min-h-10 min-w-9 rounded-md px-2 lg:min-h-8 lg:min-w-0 ${l.v !== 'en' ? 'font-np' : ''} ${prefs.uiLang === l.v ? 'bg-white text-ink' : 'text-white/75 hover:text-white'}`}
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
            <button onClick={() => setSettings(true)} aria-label={t('settings')} title={t('settings')} className="hidden size-10 place-items-center lg:grid rounded-lg text-white/80 hover:bg-white/10 hover:text-white">
              <Icon name="gear" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        {section && (
          <aside className="sticky top-[calc(env(safe-area-inset-top)+3.5rem)] hidden h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] w-64 shrink-0 overflow-y-auto bg-fr-soft lg:block print:!hidden">
            <Sidebar section={section} />
          </aside>
        )}

        <div id="main" className="min-w-0 flex-1 pb-[var(--tabbar)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] print:pb-0">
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
          <aside className="animate-slide-up absolute inset-y-0 left-0 w-[85%] max-w-xs overflow-y-auto overscroll-contain bg-fr-soft pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pt-[env(safe-area-inset-top)] shadow-2xl">
            <div className="flex justify-end p-2">
              <button onClick={() => setMenu(false)} className="grid size-10 place-items-center rounded-lg hover:bg-fr-line" aria-label={t('close')}>
                <Icon name="close" />
              </button>
            </div>
            <Sidebar section={section} onNavigate={() => setMenu(false)} />
          </aside>
        </div>
      )}

      <PhoneBar onSettings={() => setSettings(true)} />
      <SettingsDialog open={settings} onClose={() => setSettings(false)} />
      <SoundPop />
      <WordCard />
      <WritingPad />
    </div>
  )
}
