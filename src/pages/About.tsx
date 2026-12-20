import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const milestones = [
  { year: '2023', title: 'Founded', desc: 'ORIA was born from a simple belief: every African deserves world-class financial tools.' },
  { year: '2024', title: 'First 1,000 Users', desc: 'Reached our first major milestone with users across 12 countries.' },
  { year: '2025', title: 'Series A', desc: 'Raised $5M to expand our team and accelerate product development.' },
  { year: '2026', title: 'Global Launch', desc: 'Launching in 30+ countries with localized features and support.' },
]

const values = [
  { title: 'Transparency', desc: 'No hidden fees, no fine print. Every charge is visible, every rate is clear.' },
  { title: 'Innovation', desc: 'We build with the future in mind — AI-powered insights, seamless UX, and cutting-edge security.' },
  { title: 'Community', desc: 'Finance is better together. We build features that bring people closer, not further apart.' },
  { title: 'Access', desc: 'Financial tools should be accessible to everyone, regardless of background or location.' },
]

export default function About() {
  return (
    <div>
      <section className="pt-32 pb-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
            Our Story
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight mb-6">
            Built for the
            <br />
            <span className="text-gold">next generation.</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            ORIA was founded in 2023 with a clear mission: democratize access to modern financial tools
            across Africa. We saw a gap between traditional banking and digital innovation, and we decided
            to bridge it.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
              What We Stand For
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight">
              Four pillars of our
              <br />
              <span className="text-gold">philosophy</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-surface-elevated border border-border p-7 hover:border-gold/40 transition-colors"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold/0 group-hover:bg-gold transition-colors" />
                <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-3 text-text">
                  {value.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24 border-t border-border bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
              Milestones
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight">
              The road
              <span className="text-gold">so far</span>
            </h2>
          </div>

          <div className="space-y-0">
            {milestones.map((milestone, idx) => (
              <div
                key={milestone.year}
                className={`flex flex-col sm:flex-row gap-4 sm:gap-8 py-8 ${
                  idx < milestones.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <div className="sm:w-24 flex-shrink-0">
                  <span className="font-mono text-sm text-gold tracking-wider">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-base uppercase tracking-wider mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight mb-6">
            Be part of the story
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10">
            Join thousands of users who are already shaping the future of finance.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gold text-background px-10 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors"
          >
            Get Involved
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}