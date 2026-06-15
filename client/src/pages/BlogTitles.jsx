

import { useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const BlogTitles = () => {
  const { user } = useUser()
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [titles, setTitles] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!keyword) return alert('Please enter a keyword')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API_URL}/api/ai/generate-blog-titles`, {
        keyword, category, userId: user?.id
      })
      setTitles(data.titles)
    } catch (err) {
      alert('Failed to generate titles')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen px-8 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">💡 Blog Title Generator</h1>
      <p className="text-gray-400 mb-8">Get 5 catchy blog titles from a keyword</p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-6">
        <label className="text-gray-300 block mb-2">Keyword</label>
        <input
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="e.g. React JS"
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-purple-500"
        />

        <label className="text-gray-300 block mb-2">Category (optional)</label>
        <input
          value={category}
          onChange={e => setCategory(e.target.value)}
          placeholder="e.g. Technology, Health, Finance"
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-purple-500"
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
        >
          {loading ? 'Generating...' : 'Generate Titles 🚀'}
        </button>
      </div>

      {titles && (
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Generated Titles</h2>
          <p className="text-gray-300 whitespace-pre-wrap">{titles}</p>
        </div>
      )}
    </div>
  )
}

export default BlogTitles