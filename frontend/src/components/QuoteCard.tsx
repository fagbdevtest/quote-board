import type { Quote } from '../types/Quote'

interface Props {
  quote: Quote | null
  onRefresh: () => void
}

export default function QuoteCard({ quote, onRefresh }: Props) {
  return (
    <div className="relative border-l-4 border-l-[#c9a96e] border border-neutral-800 bg-neutral-900 p-8 mb-6">
      {quote ? (
        <>
          <p className="font-serif text-2xl italic leading-relaxed mb-4 text-neutral-100">
            "{quote.text}"
          </p>
          <p className="text-[#c9a96e] text-sm tracking-widest">
            — {quote.author}
          </p>
        </>
      ) : (
        <p className="text-neutral-500 italic text-center py-4">
          No quotes yet. Add one below.
        </p>
      )}
      <button
        onClick={onRefresh}
        className="absolute top-4 right-4 border border-neutral-700 text-neutral-500 px-3 py-1 text-xs hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors cursor-pointer bg-transparent"
      >
        Shuffle ↻
      </button>
    </div>
  )
}