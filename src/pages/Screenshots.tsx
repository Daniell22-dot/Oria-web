import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

const screenshots = [
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI.jpeg', alt: 'Chama UI' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama ui.jpeg', alt: 'Chama UI Overview' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Browse and search for chama.jpeg', alt: 'Browse Chamas' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama ui_declaring dividend.jpeg', alt: 'Declaring Dividend' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_My statement.jpeg', alt: 'My Statement' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Withdraw_share capital.jpeg', alt: 'Withdraw Share Capital' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Equity_screen.jpeg', alt: 'Equity Screen' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Requestig_loan.jpeg', alt: 'Requesting Loan' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Admin action wether to approve a loan.jpeg', alt: 'Admin Loan Approval' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/AI.jpeg', alt: 'AI Assistant' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/AI_service.jpeg', alt: 'AI Service' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI_Sample chama I created called Crackers.jpeg', alt: 'Sample Chama' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Exceeded maximum amount you can borrow.jpeg', alt: 'Borrow Limit' },
  { src: '/Assests/Images/Sample_Mobile_Screenshots/Chama_UI_When you try to borrow amount not achieved by the sacco or simply the amount balance Insufficient funds.jpeg', alt: 'Insufficient Funds' },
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
          <p className="text-text-muted text-lg max-w-2xl">
            Explore the ORIA mobile app interface. Every screen is designed for clarity, speed, and trust — 
            from chama management to AI-powered insights.
          </p>
        </div>
      </section>

      <section className="py-24 bg-black">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenshots.map((shot, idx) => (
              <div
                key={idx}
                className="group relative bg-dark-card border border-border overflow-hidden cursor-pointer hover:border-gold/40 transition-all duration-200"
                onClick={() => setSelected(shot.src)}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold/0 group-hover:bg-gold transition-colors" />
                <div className="aspect-[9/16] sm:aspect-[3/4] bg-black flex items-center justify-center p-4">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 border-t border-border">
                  <p className="font-mono text-xs text-txtFaint tracking-wider uppercase truncate">
                    {shot.alt}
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
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 border border-border flex items-center justify-center text-white hover:text-gold hover:border-gold transition-colors"
            onClick={() => setSelected(null)}
          >
            <X size={20} />
          </button>
          <div className="max-w-4xl max-h-[90vh] flex items-center justify-center">
            <img
              src={selected}
              alt="Screenshot preview"
              className="max-w-full max-h-[85vh] object-contain border border-border"
            />
          </div>
        </div>
      )}
    </div>
  )
}
