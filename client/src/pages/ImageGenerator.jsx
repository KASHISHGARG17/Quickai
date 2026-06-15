import { useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const ImageGenerator = () => {
  const { user } = useUser()
  const [prompt, setPrompt] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!prompt) return alert('Please enter a prompt')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API_URL}/api/ai/generate-image`, {
        prompt, userId: user?.id
      })
      setImageUrl(data.imageUrl)
    } catch (err) {
      alert('Failed to generate image')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen px-8 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">🖼️ Image Generator</h1>
      <p className="text-gray-400 mb-8">Create images from text prompts using AI</p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-6">
        <label className="text-gray-300 block mb-2">Image Prompt</label>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="e.g. A futuristic city at night with neon lights"
          rows={4}
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-purple-500 resize-none"
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
        >
          {loading ? 'Generating...' : 'Generate Image 🚀'}
        </button>
      </div>

      {imageUrl && (
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Generated Image</h2>
          <img src={imageUrl} alt="Generated" className="w-full rounded-lg" />
          <a href={imageUrl} download="generated-image.png" target="_blank" className="mt-4 inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition">
            Download Image
          </a>
        </div>
      )}
    </div>
  )
}

export default ImageGenerator