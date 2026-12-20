import { useState } from 'react'
import { FileText, X, ChevronRight } from 'lucide-react'

const legalFiles = [
  { name: 'Terms of Use', file: 'Terms and Conditions.docx' },
  { name: 'Data Privacy', file: 'Cookie Policy.docx' },
]

export default function Legal() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null)
  const [htmlContent, setHtmlContent] = useState('')
  const [loading, setLoading] = useState(false)

  const loadDoc = async (filename: string) => {
    setLoading(true)
    setHtmlContent('')
    try {
      const mammoth = (await import('mammoth')).default
      const response = await fetch(`/Legal/${encodeURIComponent(filename)}`)
      const arrayBuffer = await response.arrayBuffer()
      const result = await mammoth.convertToHtml({ arrayBuffer })
      setHtmlContent(result.value)
    } catch (e) {
      setHtmlContent('<p style="color: var(--color-error);">Failed to load document. Please try again later.</p>')
    } finally {
      setLoading(false)
    }
  }

  const handleSelect = (file: string) => {
    setSelectedDoc(file)
    loadDoc(file)
  }

  return (
    <div>
      <section className="pt-32 pb-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold block mb-4">
            Legal
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight mb-6">
            Policies &
            <span className="text-gold">rules.</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl">
            Transparency is at our core. Read our policies, guidelines, and terms — all in one place.
          </p>
        </div>
      </section>

      <section className="py-24 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="card-soft p-0 overflow-hidden sticky top-24">
                <div className="p-4 border-b border-border">
                  <h2 className="font-display font-bold text-xs text-text uppercase tracking-wider">
                    Documents
                  </h2>
                </div>
                <div className="divide-y divide-divide">
                  {legalFiles.map((doc) => (
                    <button
                      key={doc.file}
                      onClick={() => handleSelect(doc.file)}
                      className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-surface transition-colors ${
                        selectedDoc === doc.file ? 'border-l-2 border-gold' : 'border-l-2 border-transparent'
                      }`}
                    >
                      <FileText size={16} className="text-text-secondary flex-shrink-0" />
                      <span className="text-sm text-text font-medium truncate">{doc.name}</span>
                      <ChevronRight size={14} className="text-text-secondary ml-auto flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="card-soft min-h-[600px] flex flex-col">
                {selectedDoc ? (
                  <>
                    <div className="flex items-center justify-between p-4 border-b border-divide">
                      <h3 className="font-display font-bold text-sm text-text uppercase tracking-wider">
                        {legalFiles.find(d => d.file === selectedDoc)?.name}
                      </h3>
                      <button
                        onClick={() => { setSelectedDoc(null); setHtmlContent('') }}
                        className="w-8 h-8 border border-divide flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex-1 p-6 overflow-y-auto">
                      {loading ? (
                        <div className="space-y-3">
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="skeleton h-4 w-full" />
                          ))}
                        </div>
                      ) : (
                        <div
                          className="prose prose-invert dark max-w-none text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: htmlContent }}
                        />
                      )}
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-center p-8">
                    <div>
                      <FileText className="text-text-secondary mx-auto mb-4 opacity-30" size={48} />
                      <p className="text-text-secondary text-sm">Select a document from the list to read it here.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}