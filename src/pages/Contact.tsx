import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <section className="pt-32 pb-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
            Get In Touch
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight mb-6">
            Let's start a
            <br />
            <span className="text-gold">conversation.</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            Have questions about ORIA? Want to discuss enterprise solutions?
            Our team is ready to help you find the right financial path.
          </p>
        </div>
      </section>

      <section className="py-24 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-display font-bold text-xl uppercase tracking-wider mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-border flex items-center justify-center text-gold flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-1">
                      Email
                    </h3>
                    <p className="text-text-secondary text-sm">
                      hello@oriafinance.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-border flex items-center justify-center text-gold flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-1">
                      Phone
                    </h3>
                    <p className="text-text-secondary text-sm">
                      +254 700 000 000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-border flex items-center justify-center text-gold flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-1">
                      Location
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Nairobi, Kenya
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-display font-bold text-xl uppercase tracking-wider mb-8">
                Send a Message
              </h2>
              {submitted ? (
                <div className="border border-gold bg-gold/5 p-8">
                  <h3 className="font-display font-bold text-gold uppercase tracking-wider mb-2">
                    Message Sent
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-xs tracking-[0.1em] uppercase text-text-secondary mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-surface-elevated border border-border px-4 py-3 text-text text-sm focus:border-gold focus:outline-none transition-colors"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs tracking-[0.1em] uppercase text-text-secondary mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-surface-elevated border border-border px-4 py-3 text-text text-sm focus:border-gold focus:outline-none transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs tracking-[0.1em] uppercase text-text-secondary mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-surface-elevated border border-border px-4 py-3 text-text text-sm focus:border-gold focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs tracking-[0.1em] uppercase text-text-secondary mb-2">
                      Subject
                    </label>
                    <select
                      required
                      className="w-full bg-surface-elevated border border-border px-4 py-3 text-text text-sm focus:border-gold focus:outline-none transition-colors"
                    >
                      <option value="">Select a topic</option>
                      <option value="general">General Inquiry</option>
                      <option value="enterprise">Enterprise Solutions</option>
                      <option value="support">Technical Support</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-xs tracking-[0.1em] uppercase text-text-secondary mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full bg-surface-elevated border border-border px-4 py-3 text-text text-sm focus:border-gold focus:outline-none transition-colors resize-y"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-gold text-background px-8 py-4 font-display font-bold text-sm tracking-wider uppercase hover:bg-gold-light transition-colors"
                  >
                    Send Message
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
