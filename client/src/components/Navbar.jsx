import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800">
      <Link to="/" className="text-2xl font-bold text-white">
        Quick<span className="text-purple-500">AI</span>
      </Link>

      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <Link to="/dashboard" className="text-gray-300 hover:text-white transition">
            Dashboard
          </Link>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  )
}

export default Navbar