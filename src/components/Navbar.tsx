import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/screenshots', label: 'Screenshots' },
  { to: '/reports', label: 'Reports' },
  { to: '/legal', label: 'Legal' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-elevated border-b border-border">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 h-[72px]">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center">
            <img src="/icon.png" alt="ORIA" className="w-9 h-9 object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-[0.15em] uppercase">
              ORIA
            </span>
            <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">
              Finance · Reimagined
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-xs font-display font-semibold tracking-[0.1em] uppercase transition-colors ${
                location.pathname === link.to
                  ? 'text-text'
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-2 bg-gold text-background px-5 py-2.5 text-xs font-display font-bold tracking-wider uppercase hover:bg-gold-light transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}
