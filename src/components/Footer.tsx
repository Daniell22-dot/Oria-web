import { Link } from 'react-router-dom'

const footerLinks = [
  {
    title: 'Product',
    links: [
      { to: '/features', label: 'Features' },
      { to: '/screenshots', label: 'Screenshots' },
      { to: '/reports', label: 'Reports' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/about', label: 'Privacy' },
      { to: '/about', label: 'Terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-black border-t border-border pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 flex items-center justify-center">
                <img src="/icon.png" alt="ORIA" className="w-8 h-8 object-contain" />
              </div>
              <span className="font-display font-bold text-sm tracking-[0.15em] uppercase">
                ORIA
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed">
              Smart finance for everyone. Track expenses, grow investments, manage loans, and build wealth — together.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-display font-bold text-xs tracking-[0.14em] uppercase mb-5 text-text">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-text-muted text-sm hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs tracking-wider uppercase">
            © {new Date().getFullYear()} ORIA Finance. All rights reserved.
          </p>
          <p className="font-mono text-xs text-gold">
            oria &gt;_ your money, elevated
          </p>
        </div>
      </div>
    </footer>
  )
}
