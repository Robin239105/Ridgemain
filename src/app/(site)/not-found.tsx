import Link from 'next/link'
export default function NotFound() {
  return <div className="bg-sky"><div className="wrap section"><h1 className="h-page">This page has sprung a leak</h1><p className="lead mt-5 max-w-[48ch]">The address may be old or mistyped. Try one of these.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-main">Go home</Link><Link href="/services" className="btn btn-line">See services</Link><Link href="/emergency" className="btn btn-line">Emergency line</Link></div></div></div>
}
