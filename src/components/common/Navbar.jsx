import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Bell, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 lg:hidden ${
        scrolled 
          ? 'bg-dark-900/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 -ml-2 text-white/80 hover:text-white transition-colors"
        >
          <Menu size={22} />
        </motion.button>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <motion.h1 
            className="text-lg font-bold text-gradient tracking-tight"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            MovieHub
          </motion.h1>
        </Link>

        <div className="flex items-center gap-3">
          <Link to="/search">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 text-white/80 hover:text-white transition-colors"
            >
              <Search size={20} />
            </motion.button>
          </Link>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-2 -mr-2 text-white/80 hover:text-white transition-colors relative"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-orange rounded-full animate-pulse" />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-dark-800/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="max-w-lg mx-auto px-4 py-4 space-y-2">
              {[
                { path: '/', label: 'Home' },
                { path: '/search', label: 'Search' },
                { path: '/watchlist', label: 'Watchlist' },
              ].map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl transition-all ${
                      location.pathname === item.path
                        ? 'bg-accent-yellow/10 text-accent-yellow font-medium'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
