import type { Quote } from '../types/Quote'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const getAll = async (): Promise<Quote[]> => {
  const response = await fetch(`${API_URL}/api/quotes`)
  if (!response.ok) return []
  return response.json()
}

export const getRandom = async (): Promise<Quote | null> => {
  const response = await fetch(`${API_URL}/api/quotes/random`)
  if (!response.ok) return null
  return response.json()
}

export const createQuote = async (text: string, author: string): Promise<Quote | null> => {
  const response = await fetch(`${API_URL}/api/quotes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, author })
  })
  if (!response.ok) return null
  return response.json()
}

export const deleteQuote = async (id: number): Promise<boolean> => {
  const response = await fetch(`${API_URL}/api/quotes/${id}`, {
    method: 'DELETE'
  })
  return response.ok
}