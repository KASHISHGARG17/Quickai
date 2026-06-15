import { useEffect } from 'react'
import { useUser } from '@clerk/clerk-react'
import { Routes, Route } from 'react-router-dom'
import axios from 'axios'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import ArticleGenerator from './pages/ArticleGenerator'
import BlogTitles from './pages/BlogTitles'
import ImageGenerator from './pages/ImageGenerator'
import BackgroundRemover from './pages/BackgroundRemover'
import ResumeAnalyzer from './pages/ResumeAnalyzer'
import NotFound from './pages/NotFound'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const App = () => {
  const { user } = useUser()

  useEffect(() => {
    const syncCurrentUser = async () => {
      if (user) {
        try {
          await axios.post(`${API_URL}/api/user/sync`, {
            id: user.id,
            email: user.primaryEmailAddress?.emailAddress,
            name: user.fullName,
            image: user.imageUrl
          })
          console.log('✅ User synced with database')
        } catch (err) {
          console.error('❌ Failed to sync user:', err.message)
        }
      }
    }
    syncCurrentUser()
  }, [user])

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/article-generator" element={<ArticleGenerator />} />
        <Route path="/blog-titles" element={<BlogTitles />} />
        <Route path="/image-generator" element={<ImageGenerator />} />
        <Route path="/background-remover" element={<BackgroundRemover />} />
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App