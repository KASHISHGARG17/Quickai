import { SignInButton, SignedIn, SignedOut } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold text-white mb-4">
        Welcome to <span className="text-purple-500">QuickAI</span>
      </h1>
      <p className="text-gray-400 text-xl mb-8 max-w-xl">
        Generate articles, images, remove backgrounds and more — all powered by AI.
      </p>

      <SignedOut>
        <SignInButton mode="modal">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl text-lg transition">
            Get Started Free 🚀
          </button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <Link to="/dashboard">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl text-lg transition">
            Go to Dashboard 🚀
          </button>
        </Link>
      </SignedIn>
    </div>
  )
}

export default Home