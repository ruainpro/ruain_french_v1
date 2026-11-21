import { Link, Outlet } from 'react-router-dom'
import { useSettings } from '../lib/settings'

export default function Layout() {
  const { slow, setSlow } = useSettings()
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 bg-fr-deep pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
          <Link to="/" className="mr-auto font-display text-lg font-semibold">Mon cours de français</Link>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" className="size-5 accent-fr-red" checked={slow} onChange={(e) => setSlow(e.target.checked)} />
            Slow voice
          </label>
        </div>
      </header>
      <Outlet />
      <footer className="px-4 py-8 text-center text-sm text-fr-mute">
        Audio uses your device's French voice. If it sounds wrong, install a French voice in your device settings.
      </footer>
    </div>
  )
}
