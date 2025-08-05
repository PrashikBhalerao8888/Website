import React, { useState } from 'react';
import { Brain, Menu, X, ChevronRight, Users, Briefcase, BookOpen, Star, Play, Clock, Award, Zap, Target, Globe } from 'lucide-react';
import HomePage from './components/HomePage';
import CoursesPage from './components/CoursesPage';
import CommunityPage from './components/CommunityPage';
import CareerPage from './components/CareerPage';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';

type Page = 'home' | 'courses' | 'community' | 'career';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'courses':
        return <CoursesPage />;
      case 'community':
        return <CommunityPage />;
      case 'career':
        return <CareerPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Name */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-300">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AiThera
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setCurrentPage('career')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === 'career'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Career
              </button>
              <button
                onClick={() => setCurrentPage('courses')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === 'courses'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Courses
              </button>
              <button
                onClick={() => setCurrentPage('community')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === 'community'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Community
              </button>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setShowLogin(true)}
                className="px-6 py-2 text-gray-300 hover:text-white transition-colors duration-300"
              >
                Login
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Sign Up
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
            <div className="px-4 py-4 space-y-4">
              <button
                onClick={() => {
                  setCurrentPage('career');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg"
              >
                Career
              </button>
              <button
                onClick={() => {
                  setCurrentPage('courses');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg"
              >
                Courses
              </button>
              <button
                onClick={() => {
                  setCurrentPage('community');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg"
              >
                Community
              </button>
              <div className="flex space-x-4 pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    setShowLogin(true);
                    setIsMenuOpen(false);
                  }}
                  className="flex-1 px-4 py-2 text-gray-300 hover:text-white border border-gray-600 rounded-lg"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setShowSignup(true);
                    setIsMenuOpen(false);
                  }}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {renderPage()}
      </main>

      {/* Modals */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onSwitchToSignup={() => { setShowLogin(false); setShowSignup(true); }} />}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} onSwitchToLogin={() => { setShowSignup(false); setShowLogin(true); }} />}
    </div>
  );
}

export default App;