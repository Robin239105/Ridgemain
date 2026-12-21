import { Logo, Mark } from '../Logo'

export const AdminIcon = () => <Mark className="rm-mark" />
export const AdminLogo = () => <div className="rm-brand"><Logo /></div>
export const NavBrand = () => <a href="/admin" aria-label="Ridgemain admin home" className="rm-brand rm-brand--nav"><Logo /></a>
export const ViewSite = () => <a className="rm-view-site" href="/" target="_blank" rel="noreferrer">Open the website</a>
export const LoginIntro = () => <p className="rm-login-intro">Sign in to manage bookings, quotes and the website.</p>
