import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const capabilities = [
  {
    category: 'Expenses',
    items: [
      { name: 'Smart categorization', desc: 'AI-powered expense sorting across 50+ categories' },
      { name: 'Receipt scanning', desc: 'OCR-powered receipt capture and auto-matching' },
      { name: 'Budget alerts', desc: 'Real-time notifications when approaching limits' },
      { name: 'Group splitting', desc: 'Split bills and track shared expenses effortlessly' },
    ],
  },
  {
    category: 'Investments',
    items: [
      { name: 'Diversified portfolios', desc: 'Curated investment options for every risk level' },
      { name: 'Real-time tracking', desc: 'Live portfolio valuation and performance metrics' },
      { name: 'Auto-invest', desc: 'Set it and forget it with automated contributions' },
      { name: 'Exit strategies', desc: 'Smart timing suggestions based on market data' },
    ],
  },
  {
    category: 'Loans',
    items: [
      { name: 'Instant approvals', desc: 'Get approved in minutes, not days' },
      { name: 'Fair rates', desc: 'Transparent pricing with no hidden fees' },
      { name: 'Flexible terms', desc: 'Choose repayment schedules that work for you' },
      { name: 'Trusted circles', desc: 'Borrow from friends or lend to your network' },
    ],
  },
  {
    category: 'Savings',
    items: [
      { name: 'Goal-based saving', desc: 'Set targets and watch your progress' },
      { name: 'Auto-save', desc: 'Round up purchases and save the difference' },
      { name: 'Chama integration', desc: 'Pool resources with trusted groups' },
      { name: 'Rewards', desc: 'Earn bonuses for consistent saving habits' },
    ],
  },
]

const stats = [
  { label: 'Total Users', value: '5' },
  { label: 'Transactions', value: 'KSh 2.1M+' },
  { label: 'Loans Funded', value: 'KSh 4.5M' },
  { label: 'Savings Rate', value: '94.2%' },
]

export default function Features() {
  return (
    <div>
      <section className="pt-32 pb-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
            Platform
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight mb-6">
            Powerful features,
            <br />
            <span className="text-gold">incredible simplicity.</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            ORIA combines the full spectrum of personal finance into one elegant platform.
            Every feature designed with purpose, every interaction crafted for clarity.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-bold text-3xl sm:text-4xl text-gold mb-2">
                  {stat.value}
                </div>
                <div className="font-mono text-xs tracking-[0.15em] uppercase text-text-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-24 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          {capabilities.map((cap, idx) => (
            <div key={cap.category} className={idx > 0 ? 'mt-20' : ''}>
              <div className="flex items-center gap-4 mb-8">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight">
                  {cap.category}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {cap.items.map((item) => (
                  <div
                    key={item.name}
                    className="bg-surface-elevated border border-border p-6 hover:border-gold/40 transition-colors"
                  >
                    <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-2">
                      {item.name}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight mb-6">
            See ORIA in action
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10">
            Experience the full platform. No credit card required.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gold text-background px-10 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
