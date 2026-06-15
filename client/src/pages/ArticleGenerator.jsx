import { useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const ArticleGenerator = () => {
  const { user } = useUser()
  const [title, setTitle] = useState('')
  const [length, setLength] = useState('medium')
  const [article, setArticle] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!title) return alert('Please enter a title')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API_URL}/api/ai/generate-article`, {
        title, length, userId: user?.id
      })
      setArticle(data.article)
    } catch (err) {
      alert('Failed to generate article')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen px-8 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">📝 Article Generator</h1>
      <p className="text-gray-400 mb-8">Generate full articles from a title using AI</p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-6">
        <label className="text-gray-300 block mb-2">Article Title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. The Future of Artificial Intelligence"
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-purple-500"
        />

        <label className="text-gray-300 block mb-2">Article Length</label>
        <select
          value={length}
          onChange={e => setLength(e.target.value)}
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-purple-500"
        >
          <option value="short">Short (~300 words)</option>
          <option value="medium">Medium (~600 words)</option>
          <option value="long">Long (~1000 words)</option>
        </select>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
        >
          {loading ? 'Generating...' : 'Generate Article 🚀'}
        </button>
      </div>

      {article && (
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Generated Article</h2>
          <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{article}</p>
        </div>
      )}
    </div>
  )
}

export default ArticleGenerator