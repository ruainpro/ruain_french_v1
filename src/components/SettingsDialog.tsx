import { useEffect, useRef, useState, type ReactNode } from 'react'
import { download, useStore, type Prefs, type Theme, type UiLang } from '../lib/store'
import { Bi, T, useT, type Key } from '../lib/i18n'
import { currentVoice, frenchVoices, onVoicesChange, setVoicePrefs, speak, voicePrefs, type Accent } from '../lib/speech'
import Icon from './Icon'

/** Accent (France / Canada) and exact voice. Neural "Natural" / "Google" voices are listed first. */
function VoicePicker() {
  const [, bump] = useState(0)
  useEffect(() => onVoicesChange(() => bump((n) => n + 1)), [])
  const p = voicePrefs()
  const voices = frenchVoices()
  const cur = currentVoice()
  return (
    <div className="mt-3 space-y-2">
      <Segmented<Accent>
        value={p.accent}
        onChange={(accent) => setVoicePrefs({ accent, name: '' })}
        options={[
          { v: 'auto', label: <Bi en="Best" np="उत्तम" /> },
          { v: 'fr-FR', label: '🇫🇷 France' },
          { v: 'fr-CA', label: '🇨🇦 Canada' },
        ]}
      />
      {voices.length > 0 ? (
        <select
          value={p.name}
          onChange={(e) => setVoicePrefs({ name: e.target.value })}
          aria-label="French voice"
          className="w-full rounded-xl border border-fr-line bg-surface px-3 py-2 text-base lg:text-sm"
        >
          <option value="">Automatic: {cur ? `${cur.name} (${cur.lang})` : '…'}</option>
          {voices.map((v) => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
        </select>
      ) : (
        <p className="text-xs text-fr-red"><Bi en="No French voice found on this device. Install one in your system settings (Language → French → Speech)." np="यो उपकरणमा फ्रेन्च आवाज भेटिएन। सिस्टम सेटिङमा (Language → French → Speech) स्थापना गर्नुहोस्।" /></p>
      )}
      {p.accent === 'fr-CA' && cur && !cur.lang.replace('_', '-').startsWith('fr-CA') && (
        <p className="text-xs text-fr-mute"><Bi en="No Canadian voice on this device, so a France voice is used." np="यो उपकरणमा क्यानडाली आवाज छैन, त्यसैले फ्रान्सको आवाज प्रयोग हुन्छ।" /></p>
      )}
      <button onClick={() => speak('Bonjour ! Je m’appelle Sita. J’habite à Montréal, et vous ?')} className="btn w-full justify-center bg-fr-soft text-sm hover:bg-fr-blue hover:text-white">
        🔊 <Bi en="Test this voice" np="यो आवाज जाँच्नुहोस्" />
      </button>
    </div>
  )
}

function Segmented<V extends string>({ value, options, onChange }: { value: V; options: { v: V; label: ReactNode }[]; onChange: (v: V) => void }) {
  return (
    <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-fr-soft p-1">
      {options.map((o) => (
        <button
          key={o.v}
          aria-pressed={value === o.v}
          onClick={() => onChange(o.v)}
          className={`min-h-10 rounded-lg px-2 text-sm font-semibold ${value === o.v ? 'bg-surface text-fr-link shadow' : 'text-fr-mute'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Toggle({ k, label }: { k: keyof Prefs; label: Key }) {
  const { prefs, setPref } = useStore()
  const on = prefs[k] as boolean
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 py-1">
      <T k={label} />
      <input type="checkbox" className="peer sr-only" checked={on} onChange={(e) => setPref(k, e.target.checked as never)} />
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition peer-focus-visible:outline-3 peer-focus-visible:outline-fr-red ${on ? 'bg-fr-blue' : 'bg-fr-line'}`}>
        <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${on ? 'left-6' : 'left-1'}`} />
      </span>
    </label>
  )
}

export default function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { prefs, setPref, exportAll, importAll, resetAll } = useStore()
  const t = useT()
  const ref = useRef<HTMLDialogElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const restore = async (f: File | undefined) => {
    if (!f) return
    try {
      importAll(await f.text())
      setMsg(t('restored'))
    } catch {
      setMsg(t('restoreFailed'))
    }
  }

  const h = 'mb-2 font-display text-sm font-semibold uppercase tracking-wide text-fr-mute'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(32rem,calc(100%-1.5rem))] rounded-3xl bg-fr-bg p-0 text-ink shadow-2xl backdrop:bg-black/50"
    >
      <div className="flex items-center justify-between border-b border-fr-line px-5 py-4">
        <h2 className="font-display text-xl font-semibold"><T k="settings" /></h2>
        <button onClick={onClose} aria-label={t('close')} className="grid size-10 place-items-center rounded-lg hover:bg-fr-soft"><Icon name="close" /></button>
      </div>
      <div className="max-h-[75dvh] space-y-6 overflow-y-auto px-5 py-5">
        <section>
          <h3 className={h}><T k="interfaceLang" /></h3>
          <Segmented<UiLang>
            value={prefs.uiLang}
            onChange={(v) => setPref('uiLang', v)}
            options={[
              { v: 'en', label: 'English' },
              { v: 'np', label: <span className="font-np">नेपाली</span> },
              { v: 'both', label: <>EN + <span className="font-np">ने</span></> },
            ]}
          />
          <p className="mt-2 text-xs text-fr-mute"><T k="langHelp" /></p>
        </section>

        <section>
          <h3 className={h}><T k="showInLessons" /></h3>
          <p className="mb-1 text-sm text-fr-mute"><T k="showInLessonsHelp" /></p>
          <div className="divide-y divide-fr-line rounded-2xl border border-fr-line bg-surface px-4">
            <Toggle k="showSay" label="pronunciation" />
            <Toggle k="showDev" label="npPronunciation" />
            <Toggle k="showEn" label="englishMeaning" />
            <Toggle k="showNp" label="nepaliMeaning" />
          </div>
        </section>

        <section>
          <h3 className={h}><T k="voice" /></h3>
          <div className="rounded-2xl border border-fr-line bg-surface px-4">
            <Toggle k="slow" label="slowVoice" />
          </div>
          <VoicePicker />
          <p className="mt-2 text-xs text-fr-mute"><T k="voiceHelp" /></p>
        </section>

        <section>
          <h3 className={h}><T k="appearance" /></h3>
          <Segmented<Theme>
            value={prefs.theme}
            onChange={(v) => setPref('theme', v)}
            options={[
              { v: 'system', label: <T k="system" /> },
              { v: 'light', label: <T k="light" /> },
              { v: 'dark', label: <T k="dark" /> },
            ]}
          />
        </section>

        <section>
          <h3 className={h}><T k="yourData" /></h3>
          <p className="mb-3 text-sm text-fr-mute"><T k="dataHelp" /></p>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => download(`french-course-backup-${new Date().toISOString().slice(0, 10)}.json`, exportAll(), 'application/json')} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fr-blue px-4 font-semibold text-white">
              <Icon name="download" className="size-4" /> <T k="backup" />
            </button>
            <button onClick={() => fileRef.current?.click()} className="min-h-11 rounded-xl bg-fr-soft px-4 font-semibold"><T k="restore" /></button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { restore(e.target.files?.[0]); e.target.value = '' }} />
          </div>
          {msg && <p className="mt-2 text-sm font-semibold" role="status">{msg}</p>}
          <button onClick={() => confirm(t('confirmReset')) && resetAll()} className="mt-4 text-sm font-semibold text-fr-red hover:underline"><T k="reset" /></button>
        </section>
      </div>
    </dialog>
  )
}
