import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MovieProvider } from './context/MovieContext';
import Navbar from './components/common/Navbar';
import BottomNav from './components/common/BottomNav';
import Sidebar from './components/common/Sidebar';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import DetailsPage from './pages/DetailsPage';
import WatchlistPage from './pages/WatchlistPage';

const App = () => {
  const location = useLocation();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  return (
    <MovieProvider>
      <div className="min-h-screen bg-dark-900 relative">
        {/* Desktop Sidebar */}
        {isDesktop && <Sidebar />}

        {/* Main Content */}
        <div className={`${isDesktop ? 'lg:ml-[280px]' : ''} transition-all duration-300`}>
          {/* Mobile/Tablet Navbar */}
          {!isDesktop && <Navbar />}

          {/* Desktop Header */}
          {isDesktop && (
            <motion.header
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="sticky top-0 z-50 bg-dark-900/90 backdrop-blur-xl border-b border-white/5 px-8 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold text-gradient">MovieHub</h1>
              </div>
              <div className="flex items-center gap-6">
                <Link to="/search" className="text-white/60 hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                  </svg>
                </Link>
                <button className="text-white/60 hover:text-white transition-colors relative">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
                  </svg>
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-orange rounded-full" />
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-yellow to-accent-orange flex items-center justify-center">
                  <span className="text-xs font-bold text-dark-900">U</span>
                </div>
              </div>
            </motion.header>
          )}

          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage isDesktop={isDesktop} />} />
              <Route path="/search" element={<SearchPage isDesktop={isDesktop} />} />
              <Route path="/movie/:id" element={<DetailsPage isDesktop={isDesktop} />} />
              <Route path="/watchlist" element={<WatchlistPage isDesktop={isDesktop} />} />
              <Route path="/profile" element={
                <div className="pt-20 pb-20 px-4 md:px-8 lg:px-12">
                  <h1 className="text-2xl md:text-3xl font-bold text-white">Profile</h1>
                  <p className="text-white/50 mt-2">Coming soon...</p>
                </div>
              } />
            </Routes>
          </AnimatePresence>
        </div>

        {/* Mobile Bottom Nav */}
        {!isDesktop && <BottomNav />}
      </div>
    </MovieProvider>
  );
};

export default App;
