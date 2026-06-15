import { useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const BackgroundRemover = () => {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImage(file)
    setPreview(URL.createObjectURL(file))
    setResult('')
  }

  const handleRemove = async () => {
    if (!image) return alert('Please upload an image')
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', image)
      const { data } = await axios.post(`${API_URL}/api/ai/remove-background`, formData)
      setResult(data.image)
    } catch (err) {
      alert('Failed to remove background')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen px-8 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">✂️ Background Remover</h1>
      <p className="text-gray-400 mb-8">Remove background from any image instantly</p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-6">
        <label className="text-gray-300 block mb-2">Upload Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-4"
        />
        {preview && (
          <img src={preview} alt="Preview" className="w-full rounded-lg mb-4 max-h-64 object-contain" />
        )}
        <button
          onClick={handleRemove}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
        >
          {loading ? 'Processing...' : 'Remove Background 🚀'}
        </button>
      </div>

      {result && (
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Result</h2>
          <img src={result} alt="Result" className="w-full rounded-lg mb-4" />
          <a href={result} download="no-background.png" className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition">
            Download Image
          </a>
        </div>
      )}
    </div>
  )
}

export default BackgroundRemover