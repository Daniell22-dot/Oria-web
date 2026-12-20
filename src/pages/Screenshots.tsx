import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

const screenshots = [
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI.jpeg',
    alt: 'Chama UI',
    title: 'Chama Dashboard',
    desc: 'Main dashboard view of an active chama showing total pooled contributions, active member count, recent transaction timeline, and group financial health metrics. Users can quickly see how much the group has saved together and track every member\'s contribution streak.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Chama ui.jpeg',
    alt: 'Chama UI Overview',
    title: 'Chama Management Overview',
    desc: 'Complete overview of chama management features including pending contributions awaiting approval, upcoming meeting schedules, group announcement feed, and quick-access controls for chairpersons to manage group settings.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Browse and search for chama.jpeg',
    alt: 'Browse Chamas',
    title: 'Browse & Discover Chamas',
    desc: 'Public marketplace to discover and join chamas. Search by group name, category, or location. View member counts, minimum contribution amounts, meeting frequency, and historical performance ratings before requesting to join.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Chama ui_declaring dividend.jpeg',
    alt: 'Declaring Dividend',
    title: 'Declare Dividends',
    desc: 'Chairperson interface for declaring dividends. The system calculates total surplus from profits or interest, divides it proportionally among active members, and allows the chair to broadcast the declaration to all members with instant push notifications.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_My statement.jpeg',
    alt: 'My Statement',
    title: 'My Chama Statement',
    desc: 'Personal chama statement page showing your complete contribution history, dividend earnings, share capital balance, withdrawal records, and projected returns over time. Includes a summary card with total saved, last contribution date, and next expected contribution.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Withdraw_share capital.jpeg',
    alt: 'Withdraw Share Capital',
    title: 'Withdraw Share Capital',
    desc: 'Secure withdrawal flow for share capital. Enter the amount to withdraw, choose your payout method (M-Pesa, bank transfer, or cheque), confirm the transaction with PIN or biometric authentication, and track real-time processing status until funds hit your account.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Equity_screen.jpeg',
    alt: 'Equity Screen',
    title: 'Equity Portfolio Screen',
    desc: 'Detailed equity tracker displaying your total invested amount across all chamas and individual projects, current portfolio market value, unrealized gains or losses, percentage growth per asset class, and historical performance charts.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Requestig_loan.jpeg',
    alt: 'Requesting Loan',
    title: 'Request a Loan',
    desc: 'Loan request form with intelligent amount validation. Select your loan purpose (emergency, business, education), choose a repayment period that matches your cash flow, and receive instant eligibility feedback based on your chama standing, contribution history, and credit score.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Admin action wether to approve a loan.jpeg',
    alt: 'Admin Loan Approval',
    title: 'Admin Loan Approval',
    desc: 'Dedicated admin panel for reviewing and approving loan requests. Shows borrower profile, chama membership duration, creditworthiness indicators, requested amount versus available group funds, and one-tap approve or reject actions with mandatory reason logging.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/AI.jpeg',
    alt: 'AI Assistant',
    title: 'AI Financial Assistant',
    desc: 'Built-in AI assistant that analyzes your spending patterns, income consistency, and savings habits. Delivers personalized budget recommendations, alerts you to unusual expenses, suggests optimal contribution amounts, and helps you set realistic financial goals.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/AI_service.jpeg',
    alt: 'AI Service',
    title: 'AI-Powered Service Recommendations',
    desc: 'Recommendation engine that suggests relevant ORIA features based on your behavior. If you frequently save, it highlights investment pools. If you borrow occasionally, it surfaces lower-interest group loans. All recommendations update dynamically as your usage changes.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI_Sample chama I created called Crackers.jpeg',
    alt: 'Sample Chama',
    title: '"Crackers" Chama Detail View',
    desc: 'Detailed group page for the user-created chama named "Crackers". Shows group rules, member roster with join dates, contribution frequency settings (weekly, monthly), admin controls, group balance, and options to edit group name, change meeting day, or dissolve the group.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Exceeded maximum amount you can borrow.jpeg',
    alt: 'Borrow Limit',
    title: 'Maximum Borrow Limit Reached',
    desc: 'Clear notification screen when a user tries to borrow more than their approved limit. Displays your current available limit, total outstanding loans, credit utilization percentage, and suggests concrete alternatives like requesting a smaller amount or consolidating existing loans.',
  },
  {
    src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI_When you try to borrow amount not achieved by the sacco or simply the amount balance Insufficient funds.jpeg',
    alt: 'Insufficient Funds',
    title: 'Insufficient Group Funds',
    desc: 'Error screen triggered when the chama\'s pooled funds cannot cover the requested loan amount. Shows the current available group balance, the requested amount, the shortfall, and suggests waiting for the next contribution cycle or requesting a smaller loan.',
  },
]

export default function Screenshots() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div>
      <section className="pt-32 pb-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
            Mobile Experience
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight mb-6">
            App
            <span className="text-gold">screenshots.</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            Explore the ORIA mobile app interface in detail. Every screen is designed for clarity, speed, and trust — from chama management and loan approvals to AI-powered financial insights.
          </p>
        </div>
      </section>

      <section className="py-24 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenshots.map((shot, idx) => (
              <div
                key={idx}
                className="group relative bg-surface-elevated border border-divide overflow-hidden cursor-pointer hover:border-gold/40 transition-all duration-200"
                onClick={() => setSelected(shot.src)}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold/0 group-hover:bg-gold transition-colors" />
                <div className="aspect-[9/16] sm:aspect-[3/4] bg-background flex items-center justify-center p-4">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 border-t border-divide">
                  <p className="font-display font-bold text-xs text-text uppercase tracking-wider mb-1">
                    {shot.title}
                  </p>
                  <p className="text-text-secondary text-xs leading-relaxed line-clamp-3">
                    {shot.desc}
                  </p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="w-12 h-12 bg-gold/20 border border-gold/40 flex items-center justify-center">
                    <ZoomIn className="text-gold w-6 h-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-surface-elevated/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 border border-divide flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold transition-colors"
            onClick={() => setSelected(null)}
          >
            <X size={20} />
          </button>
          <div className="max-w-4xl max-h-[90vh] flex items-center justify-center">
            <img
              src={selected}
              alt="Screenshot preview"
              className="max-w-full max-h-[85vh] object-contain border border-divide"
            />
          </div>
        </div>
      )}
    </div>
  )
}