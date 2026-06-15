import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold text-purple-500 mb-4">404</h1>
      <p className="text-gray-400 text-xl mb-6">Page not found</p>
      <Link to="/" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition">
        Go Home
      </Link>
    </div>
  )
}

export default NotFound