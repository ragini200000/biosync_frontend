import { useState } from 'react'

const Header = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (page) => {
    setCurrentPage(page)
    setIsMenuOpen(false)
  }

  // Different header styles for different pages
  const getHeaderStyle = () => {
    switch (currentPage) {
      case 'technology':
        return "sticky top-0 z-40 flex items-center justify-between whitespace-nowrap px-10 py-4 glassmorphism"
      case 'applications':
        return "sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-primary-glow/20 bg-background/50 px-10 py-4 backdrop-blur-md"
      default:
        return "sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-primary/20"
    }
  }

  const getNavItems = () => {
    switch (currentPage) {
      case 'technology':
        return [
          { name: 'Technology', page: 'technology', active: true },
          { name: 'Applications', page: 'applications', active: false },
          { name: 'About Us', page: 'home', active: false },
          { name: 'Ethics', page: 'home', active: false }
        ]
      case 'applications':
        return [
          { name: 'Overview', page: 'home', active: false },
          { name: 'Applications', page: 'applications', active: true },
          { name: 'Technology', page: 'technology', active: false },
          { name: 'Publications', page: 'home', active: false },
          { name: 'Team', page: 'home', active: false },
          { name: 'Contact', page: 'home', active: false }
        ]
      default:
        return [
          { name: 'The Problem', page: 'home', active: true },
          { name: 'Innovation', page: 'technology', active: false },
          { name: 'Applications', page: 'applications', active: false },
          { name: 'Simulation', page: 'simulation', active: false },
          { name: 'Statistics', page: 'statistics', active: false }
        ]
    }
  }

  const getButtonText = () => {
    switch (currentPage) {
      case 'technology':
        return 'Request Demo'
      case 'applications':
        return 'Get Started'
      default:
        return 'Get Started'
    }
  }

  const getButtonStyle = () => {
    switch (currentPage) {
      case 'technology':
        return "relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-text rounded-full group bg-gradient-to-br from-secondary via-primary-glow to-accent group-hover:from-secondary group-hover:via-primary-glow group-hover:to-accent focus:ring-4 focus:outline-none focus:ring-primary-glow/50"
      case 'applications':
        return "flex min-w-[120px] items-center justify-center rounded-full bg-primary-glow px-6 py-2.5 font-bold text-background transition-all hover:bg-accent hover:shadow-[0_0_20px_var(--tw-shadow-color)] shadow-accent"
      default:
        return "hidden md:flex items-center justify-center px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-background transition-all duration-300 hover:shadow-[0_0_15px_rgba(140,82,255,0.8)]"
    }
  }

  const navItems = getNavItems()

  return (
    <header className={getHeaderStyle()}>
      <nav className={currentPage === 'home' ? "container mx-auto flex items-center justify-between px-6 py-4" : "flex items-center gap-4"}>
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-4"
        >
          {currentPage === 'technology' ? (
            <div className="w-8 h-8 text-primary-glow">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C12.95 4 4 12.95 4 24C4 35.05 12.95 44 24 44C35.05 44 44 35.05 44 24C44 12.95 35.05 4 24 4ZM24 38C16.27 38 10 31.73 10 24C10 16.27 16.27 10 24 10C31.73 10 38 16.27 38 24C38 31.73 31.73 38 24 38Z" fill="currentColor" fillOpacity="0.3"></path>
                <path d="M29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187Z" fill="url(#paint0_linear_1_2)"></path>
                <defs>
                  <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2" x1="24" x2="24" y1="3" y2="45">
                    <stop stopColor="#8C52FF"></stop>
                    <stop offset="0.5" stopColor="#00E5FF"></stop>
                    <stop offset="1" stopColor="#FF4FC3"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          ) : currentPage === 'applications' ? (
            <svg className="h-8 w-8 text-primary-glow" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4C12.95 4 4 12.95 4 24C4 35.05 12.95 44 24 44C35.05 44 44 35.05 44 24C44 12.95 35.05 4 24 4ZM24 42C14.06 42 6 33.94 6 24C6 14.06 14.06 6 24 6C33.94 6 42 14.06 42 24C42 33.94 33.94 42 24 42Z" fill="currentColor"></path>
              <path d="M28 16C28 18.21 26.21 20 24 20C21.79 20 20 18.21 20 16C20 13.79 21.79 12 24 12C26.21 12 28 13.79 28 16Z" fill="currentColor"></path>
              <path d="M24 28C21.79 28 20 29.79 20 32C20 34.21 21.79 36 24 36C26.21 36 28 34.21 28 32C28 29.79 26.21 28 24 28Z" fill="currentColor"></path>
              <path d="M36 24C36 26.21 34.21 28 32 28C29.79 28 28 26.21 28 24C28 21.79 29.79 20 32 20C34.21 20 36 21.79 36 24Z" fill="currentColor"></path>
              <path d="M16 24C16 26.21 13.79 28 11.5 28C9.21 28 8 26.21 8 24C8 21.79 9.21 20 11.5 20C13.79 20 16 21.79 16 24Z" fill="currentColor"></path>
            </svg>
          ) : (
            <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          )}
          <h1 className={`text-2xl font-display font-bold ${currentPage === 'applications' ? 'font-orbitron tracking-widest text-text' : 'text-text-primary'}`}>
            BioSync
          </h1>
        </button>
        
        {currentPage === 'home' ? (
          <>
            <div className="hidden md:flex items-center gap-8 font-body">
              {navItems.map((item) => (
                <button 
                  key={item.name}
                  onClick={() => handleNavClick(item.page)}
                  className={`transition-colors duration-300 ${item.active ? 'text-primary' : 'text-text-primary hover:text-primary'}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            
            <button className="hidden md:flex items-center justify-center px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-background transition-all duration-300 hover:shadow-[0_0_15px_rgba(140,82,255,0.8)]">
              <span className="font-medium">Get Started</span>
            </button>

            {/* Mobile menu button */}
            <button 
              className="md:hidden text-text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </>
        ) : (
          <>
            <nav className="flex-1 flex justify-center items-center gap-10">
              {navItems.map((item) => (
                <button 
                  key={item.name}
                  onClick={() => handleNavClick(item.page)}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    item.active 
                      ? 'text-accent' 
                      : 'text-text/70 hover:text-accent'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
            
            <button className={getButtonStyle()}>
              {currentPage === 'technology' ? (
                <span className="relative px-6 py-2.5 transition-all ease-in duration-75 bg-background rounded-full group-hover:bg-opacity-0">
                  {getButtonText()}
                </span>
              ) : (
                <span className="truncate">{getButtonText()}</span>
              )}
            </button>
          </>
        )}
      </nav>

      {/* Mobile menu for home page */}
      {currentPage === 'home' && isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-primary/20">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <button 
                key={item.name}
                onClick={() => handleNavClick(item.page)}
                className="block w-full text-left text-text-primary hover:text-primary transition-colors duration-300"
              >
                {item.name}
              </button>
            ))}
            <button className="w-full flex items-center justify-center px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary hover:text-background transition-all duration-300">
              <span className="font-medium">Get Started</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
