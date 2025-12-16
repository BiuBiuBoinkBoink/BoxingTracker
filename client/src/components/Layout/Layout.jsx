import { Link, useLocation } from 'react-router-dom'
import { Home, Calendar, Timer, BookOpen, MoreHorizontal } from 'lucide-react'

function Layout({ children }) {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Timer'
      case '/progress':
        return 'Progress'
      case '/stats':
        return 'Advanced Stats'
      case '/settings':
        return 'Settings'
      default:
        return 'Boxing Tracker'
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-gray-800 sticky top-0 bg-background z-10">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white text-center">{getPageTitle()}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-secondary border-t border-gray-800 z-50">
        <div className="container mx-auto px-2">
          <div className="flex justify-around items-center">
            <Link
              to="/"
              className={`flex flex-col items-center py-3 px-4 transition-colors ${
                isActive('/')
                  ? 'text-white'
                  : 'text-gray-400'
              }`}
            >
              <Home size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link
              to="/progress"
              className={`flex flex-col items-center py-3 px-4 transition-colors ${
                isActive('/progress')
                  ? 'text-white'
                  : 'text-gray-400'
              }`}
            >
              <Calendar size={24} />
              <span className="text-xs mt-1">Progress</span>
            </Link>
            <Link
              to="/"
              className={`flex flex-col items-center py-3 px-4 transition-colors ${
                isActive('/')
                  ? 'text-white'
                  : 'text-gray-400'
              }`}
            >
              <Timer size={24} />
              <span className="text-xs mt-1">Timer</span>
            </Link>
            <Link
              to="/progress"
              className="flex flex-col items-center py-3 px-4 text-gray-400"
            >
              <BookOpen size={24} />
              <span className="text-xs mt-1">Techniques</span>
            </Link>
            <Link
              to="/settings"
              className={`flex flex-col items-center py-3 px-4 transition-colors ${
                isActive('/settings')
                  ? 'text-white'
                  : 'text-gray-400'
              }`}
            >
              <MoreHorizontal size={24} />
              <span className="text-xs mt-1">More</span>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Layout
