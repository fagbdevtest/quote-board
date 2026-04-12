import { useState } from 'react'

interface Props {
  onSubmit: (text: string, author: string) => void
  loading: boolean
}

export default function QuoteForm({ onSubmit, loading }: Props) {
  const [text, setText] = useState('')
  const [author, setAuthor] = useState('')

  const handleSubmit = () => {
    if (!text.trim() || !author.trim()) return
    onSubmit(text, author)
    setText('')
    setAuthor('')
  }

  return (
    <div className="border border-neutral-800 bg-neutral-900 p-8 mb-6">
      <h2 className="font-serif text-xl text-neutral-400 font-normal mb-5">
        Add a Quote
      </h2>
      <input
        type="text"
        placeholder="Quote text..."
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full bg-black border border-neutral-800 text-neutral-100 px-4 py-3 mb-3 text-sm outline-none focus:border-[#c9a96e] transition-colors placeholder:text-neutral-600"
      />
      <input
        type="text"
        placeholder="Author..."
        value={author}
        onChange={e => setAuthor(e.target.value)}
        className="w-full bg-black border border-neutral-800 text-neutral-100 px-4 py-3 mb-4 text-sm outline-none focus:border-[#c9a96e] transition-colors placeholder:text-neutral-600"
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-[#c9a96e] text-black py-3 text-xs font-medium tracking-widest uppercase hover:bg-[#e0c08a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {loading ? 'Adding...' : 'Add Quote'}
      </button>
    </div>
  )
}