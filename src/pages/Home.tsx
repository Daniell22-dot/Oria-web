import { Link } from 'react-router-dom'
import { TrendingUp, Wallet, Shield, BarChart3, ArrowRight } from 'lucide-react'

const stats = [
  { label: 'Total Users', value: '5' },
  { label: 'Transactions', value: 'KSh 2.1M+' },
  { label: 'Loans Funded', value: 'KSh 4.5M' },
  { label: 'Savings Rate', value: '94.2%' },
]

const features = [
  {
    icon: Wallet,
    title: 'Smart Expense Tracking',
    description: 'Categorize and monitor every shilling. Real-time insights into where your money goes.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Growth',
    description: 'Diversify your portfolio with curated investment opportunities. Track returns in real-time.',
  },
  {
    icon: Shield,
    title: 'Secure Lending',
    description: 'Borrow and lend within trusted circles. Fair rates, transparent terms, instant settlements.',
  },
  {
    icon: BarChart3,
    title: 'Wealth Analytics',
    description: 'Visualize your financial health with detailed reports and predictive analytics.',
  },
]

const testimonials = [
  { name: 'Alexander Kaka', text: 'ORIA changed how I manage my money. Simple, fast, and truly African.', lang: 'English' },
  { name: 'Wonder', text: 'Ninapenda jinsi ORIA inanifaa. Inafanya pesa kuwa rahisi kusimamia.', lang: 'Swahili' },
  { name: 'Joe', text: 'The best finance app I have ever used. The chama features are outstanding.', lang: 'English' },
  { name: 'GM', text: 'ORIA imebadilisha maisha yangu. Ninahifadhi na kuwekeza kwa urahisi.', lang: 'Swahili' },
  { name: 'A friend in Church', text: 'Our group savings have never been this organized. Thank you ORIA.', lang: 'English' },
  { name: 'Me', text: 'I built this because I needed it. Now everyone can have a better financial life.', lang: 'English' },
]

const homeScreenshots = [
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI.jpeg', alt: 'Chama UI', desc: 'Main dashboard of an active chama showing total contributions, member count, and recent activity timeline for the "Crackers" investment group.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Equity_screen.jpeg', alt: 'Equity Screen', desc: 'Individual equity tracker displaying total invested amount, current portfolio value, unrealized gains or losses, and percentage growth across all assets.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/AI.jpeg', alt: 'AI Assistant', desc: 'AI-powered financial assistant analyzing your spending patterns. Get personalized budget recommendations, savings goals, and investment suggestions based on your transaction history.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Requestig_loan.jpeg', alt: 'Requesting Loan', desc: 'Loan request form with dynamic amount validation. Select loan purpose, choose repayment period, and see instant eligibility feedback based on your chama history and credit score.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_My statement.jpeg', alt: 'My Statement', desc: 'Personal chama statement showing your contribution history, dividend earnings, share capital balance, and projected returns over time with downloadable PDF export.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Admin action wether to approve a loan.jpeg', alt: 'Admin Loan Approval', desc: 'Admin loan approval panel. Review borrower details, creditworthiness indicators, chama standing, and approve or reject with one tap.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama ui_declaring dividend.jpeg', alt: 'Declaring Dividend', desc: 'Chairperson declaring dividends for the group. Review total surplus, calculate per-member payouts, and broadcast the declaration to all members instantly.' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Withdraw_share capital.jpeg', alt: 'Withdraw Share Capital', desc: 'Withdraw share capital flow. Enter amount, confirm withdrawal method via M-Pesa or bank, and track real-time processing status with instant notifications.' },
]

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px]">
        <div className="absolute inset-0 bg-gradient-to-br from-background/20 via-background to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(197,164,109,0.08),_transparent_50%)]" />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(245,243,239,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,243,239,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-border bg-surface-elevated mb-8">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
                Live platform metrics
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight uppercase mb-6">
              Your money,
              <br />
              <span className="text-gold">made simple.</span>
            </h1>

            <p className="text-text-secondary text-lg sm:text-xl max-w-xl mb-10 leading-relaxed">
              ORIA brings together expenses, investments, loans, and savings in one powerful platform.
              Built for the modern African who refuses to choose between tradition and innovation.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gold text-background px-8 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 border border-border text-text-secondary px-8 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-surface-elevated hover:border-border-light transition-colors"
              >
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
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

      {/* MARQUEE / REVIEWS */}
      <section className="border-b border-border bg-surface-elevated overflow-hidden py-6">
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-marquee-ltr">
            {[...testimonials, ...testimonials].map((t, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 mx-8 whitespace-nowrap"
              >
                <span className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                <span className="font-display font-bold text-sm text-text uppercase tracking-wider">
                  {t.name}
                </span>
                <span className="font-mono text-xs text-text-secondary uppercase tracking-widest">
                  {t.text}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
              Capabilities
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight">
              Everything you need to
              <br />
              <span className="text-gold">master your finances</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative bg-surface-elevated border border-border p-7 hover:border-gold/40 transition-all duration-200"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold/0 group-hover:bg-gold transition-colors" />
                <div className="w-11 h-11 border border-border flex items-center justify-center text-gold mb-5 group-hover:border-gold transition-colors">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm tracking-wider uppercase mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-gold font-display font-bold text-sm tracking-wider uppercase hover:text-gold-light transition-colors"
            >
              View all features
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SCREENSHOTS PREVIEW */}
      <section className="py-24 bg-surface-elevated border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
              Mobile Experience
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight">
              See the app in
              <span className="text-gold">action.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {homeScreenshots.map((shot, idx) => (
              <Link
                key={idx}
                to="/screenshots"
                className="group relative bg-surface-elevated border border-border overflow-hidden hover:border-gold/40 transition-all duration-200"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold/0 group-hover:bg-gold transition-colors" />
                <div className="aspect-[9/16] bg-background flex items-center justify-center p-2">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 border-t border-border">
                  <p className="font-mono text-[10px] text-text-secondary tracking-wider uppercase leading-tight">
                    {shot.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/screenshots"
              className="inline-flex items-center gap-2 text-gold font-display font-bold text-sm tracking-wider uppercase hover:text-gold-light transition-colors"
            >
              View all screenshots
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* REPORTS CTA */}
      <section className="py-24 bg-surface-elevated border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="card-soft p-8 md:p-12 text-center">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
              Documentation
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight mb-6">
              Real user
              <span className="text-gold">reports.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10">
              Transparent, detailed, and ready to share. Review sample reports generated directly from the ORIA app.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/reports"
                className="inline-flex items-center gap-2 bg-gold text-background px-8 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors"
              >
                Read Reports
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight mb-6">
            Ready to take control?
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10">
            Join thousands of users already building wealth with ORIA. Start your journey today.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gold text-background px-10 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors"
          >
            Get Started Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
