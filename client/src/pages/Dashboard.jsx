import { useUser } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { user } = useUser()

  const tools = [
    { title: '📝 Article Generator', desc: 'Generate full articles from a title', path: '/article-generator' },
    { title: '💡 Blog Title Generator', desc: 'Get catchy blog titles from keywords', path: '/blog-titles' },
    { title: '🖼️ Image Generator', desc: 'Create images from text prompts', path: '/image-generator' },
    { title: '✂️ Background Remover', desc: 'Remove background from any image', path: '/background-remover' },
    { title: '📄 Resume Analyzer', desc: 'Get AI feedback on your resume', path: '/resume-analyzer' },
  ]

  return (
    <div className="min-h-screen px-8 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">
        Welcome back, {user?.firstName} 👋
      </h1>
      <p className="text-gray-400 mb-10">What would you like to create today?</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, i) => (
          <Link to={tool.path} key={i}>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 hover:border-purple-500 cursor-pointer transition">
              <h2 className="text-xl font-semibold text-white mb-2">{tool.title}</h2>
              <p className="text-gray-400">{tool.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard