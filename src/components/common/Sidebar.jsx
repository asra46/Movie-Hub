import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, Bookmark, User, Settings, LogOut, Film, Star, TrendingUp } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/watchlist', icon: Bookmark, label: 'Watchlist' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const categories = [
    { icon: Film, label: 'Browse Movies' },
    { icon: Search, label: 'Search Movies' },
    { icon: Star, label: 'Movie Details' },
    { icon: Bookmark, label: 'Watchlist' },
    { icon: TrendingUp, label: 'Pagination' },
  ];

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 h-screen w-[280px] bg-dark-800/95 backdrop-blur-xl border-r border-white/5 z-50 hidden lg:flex flex-col"
    >
      {/* Logo */}
      <div className="p-6 pb-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-yellow to-accent-orange flex items-center justify-center">
            <Film size={20} className="text-dark-900" />
          </div>
          <h1 className="text-2xl font-bold text-gradient">MovieHub</h1>
        </Link>
      </div>

      {/* Features Section */}
      <div className="px-6 py-4">
        <h3 className="text-xs font-semibold text-accent-yellow uppercase tracking-wider mb-3">Features</h3>
        <div className="space-y-1">
          {categories.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              <item.icon size={18} />
              <span className="text-sm">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-white/10" />

      {/* Navigation */}
      <div className="px-6 py-4 flex-1">
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Navigation</h3>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-accent-yellow/10 text-accent-yellow font-medium' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={18} />
                <span className="text-sm">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebarIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-yellow"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-6 border-t border-white/5">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all w-full">
          <Settings size={18} />
          <span className="text-sm">Settings</span>
        </button>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:text-red-400 hover:bg-red-400/10 transition-all w-full mt-1">
          <LogOut size={18} />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
