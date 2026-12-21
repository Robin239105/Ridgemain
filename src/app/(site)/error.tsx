'use client'
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <div className="bg-sky"><div className="wrap section"><h1 className="h-page">Something broke on our side</h1><p className="lead mt-5">Try again. If it keeps happening, call us.</p><button type="button" onClick={reset} className="btn btn-main mt-8">Try again</button></div></div>
}
