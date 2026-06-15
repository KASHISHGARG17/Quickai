import { useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const ResumeAnalyzer = () => {
  const { user } = useUser()
  const [resumeText, setResumeText] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!resumeText) return alert('Please paste your resume text')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API_URL}/api/ai/analyze-resume`, {
        resumeText, userId: user?.id
      })
      setAnalysis(data.analysis)
    } catch (err) {
      alert('Failed to analyze resume')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen px-8 py-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2">📄 Resume Analyzer</h1>
      <p className="text-gray-400 mb-8">Get AI-powered feedback on your resume</p>

      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-6">
        <label className="text-gray-300 block mb-2">Paste Your Resume Text</label>
        <textarea
          value={resumeText}
          onChange={e => setResumeText(e.target.value)}
          placeholder="Paste your resume content here..."
          rows={10}
          className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-purple-500 resize-none"
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition"
        >
          {loading ? 'Analyzing...' : 'Analyze Resume 🚀'}
        </button>
      </div>

      {analysis && (
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Analysis Result</h2>
          <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{analysis}</p>
        </div>
      )}
    </div>
  )
}

export default ResumeAnalyzer