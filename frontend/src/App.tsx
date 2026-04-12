import { useState, useEffect } from 'react'
import './index.css'
import type { Quote } from './types/Quote'
import QuoteCard from './components/QuoteCard'
import QuoteForm from './components/QuoteForm'
import QuoteList from './components/QuoteList'
import { createQuote, deleteQuote, getAll, getRandom } from './services/quoteService'

function App() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [randomQuote, setRandomQuote] = useState<Quote | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadInitialData = async () => {
      const [quotesData, randomData] = await Promise.all([getAll(), getRandom()])
      setQuotes(quotesData)
      setRandomQuote(randomData)
    }
    loadInitialData()
  }, [])

  const fetchQuotes = async () => {
    const data = await getAll()
    setQuotes(data)
  }

  const fetchRandom = async () => {
    const data = await getRandom()
    setRandomQuote(data)
  }

  const handleCreate = async (text: string, author: string) => {
    setLoading(true)
    await createQuote(text, author)
    await fetchQuotes()
    await fetchRandom()
    setLoading(false)
  }

  const handleDelete = async (id: number) => {
    await deleteQuote(id)
    await fetchQuotes()
    await fetchRandom()
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <header className="text-center mb-12">
        <h1 className="font-serif text-6xl font-bold text-[#c9a96e] tracking-tight">
          Quote Board
        </h1>
        <p className="text-neutral-500 font-light mt-2 tracking-[0.2em] uppercase text-xs">
          Collect words that matter
        </p>
      </header>
      <main>
        <QuoteCard quote={randomQuote} onRefresh={fetchRandom} />
        <QuoteForm onSubmit={handleCreate} loading={loading} />
        <QuoteList quotes={quotes} onDelete={handleDelete} />
      </main>
    </div>
  )
}

export default App