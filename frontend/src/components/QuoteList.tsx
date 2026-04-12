import type { Quote } from '../types/Quote'

interface Props {
  quotes: Quote[]
  onDelete: (id: number) => void
}

export default function QuoteList({ quotes, onDelete }: Props) {
  if (quotes.length === 0) {
    return <p className="text-neutral-500 italic text-center py-4">No quotes yet.</p>
  }

  return (
    <div>
      <h2 className="font-serif text-xl text-neutral-400 font-normal mb-5">
        All Quotes
      </h2>
      {quotes.map(quote => (
        <div
          key={quote.id}
          className="flex items-center justify-between gap-4 border border-neutral-800 p-5 mb-3 hover:border-[#c9a96e] transition-colors group"
        >
          <div className="flex-1">
            <p className="font-serif italic text-neutral-100 mb-1">
              "{quote.text}"
            </p>
            <p className="text-[#c9a96e] text-xs tracking-widest">
              — {quote.author}
            </p>
          </div>
          <button
            onClick={() => onDelete(quote.id)}
            className="border border-neutral-700 text-neutral-500 w-8 h-8 flex items-center justify-center text-xs hover:border-red-700 hover:text-red-500 transition-colors flex-shrink-0 cursor-pointer bg-transparent group-hover:border-neutral-600"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}