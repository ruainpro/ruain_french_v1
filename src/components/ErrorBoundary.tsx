// Catches a crash inside one page so the rest of the site (top bar, sidebar) keeps working.
// Shows a friendly message in English and Nepali with "Try again" and "Reload", plus the error for bug reports.
import { Component, type ReactNode } from 'react'

/** Give it key={pathname}: a new page gets a fresh boundary, so one broken page never blocks the next. */
interface Props {
  children: ReactNode
}
interface State {
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error) {
    console.error('Page error:', error)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    return (
      <main className="mx-auto w-full max-w-2xl px-4 py-10">
        <div className="rounded-2xl border-l-4 border-fr-red bg-fr-red/5 p-5">
          <h1 className="font-display text-2xl font-bold">⚠️ Something went wrong on this page</h1>
          <p className="mt-1 font-np text-fr-mute">यो पृष्ठमा केही गडबड भयो</p>
          <p className="mt-3">Your progress and notes are safe. Try again, or reload the site.</p>
          <p className="font-np text-sm text-fr-mute">तपाईंको प्रगति र नोट सुरक्षित छन्। फेरि प्रयास गर्नुहोस्, वा साइट रिलोड गर्नुहोस्।</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => this.setState({ error: null })} className="btn btn-primary">Try again · फेरि</button>
            <button onClick={() => window.location.reload()} className="btn bg-fr-soft">Reload · रिलोड</button>
          </div>
          <details className="mt-4 text-xs text-fr-mute">
            <summary className="cursor-pointer">Error details</summary>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap">{error.message}</pre>
          </details>
        </div>
      </main>
    )
  }
}
