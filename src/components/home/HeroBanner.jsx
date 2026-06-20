import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Check, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMovies } from '../../context/MovieContext';

const HeroBanner = ({ movies, isDesktop }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { toggleWatchlist, isInWatchlist } = useMovies();

  // Filter out movies without backdrops
  const validMovies = movies.filter(m => m.backdrop && !m.backdrop.includes('placeholder'));
  const currentMovie = validMovies[currentIndex] || movies[0];

  useEffect(() => {
    if (validMovies.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validMovies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [validMovies.length]);

  if (!currentMovie) return null;

  const inWatchlist = isInWatchlist(currentMovie.id);

  return (
    <div className={`relative overflow-hidden hero-3d ${isDesktop ? 'h-[70vh] lg:h-[80vh]' : 'h-[420px]'}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center hero-3d-image"
            style={{ 
              backgroundImage: `url(${currentMovie.backdrop})`,
              backgroundColor: '#1a1a2e'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className={`relative h-full flex flex-col justify-end p-6 md:p-10 lg:p-16 max-w-7xl mx-auto hero-3d-content ${isDesktop ? 'lg:pb-20' : 'pb-8'}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={isDesktop ? 'lg:max-w-2xl' : ''}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 bg-accent-yellow/20 text-accent-yellow text-xs font-bold rounded-md">
              {currentMovie.year}
            </span>
            <span className="text-white/60 text-xs">{currentMovie.genre.slice(0, 3).join(', ')}</span>
          </div>

          <h2 className={`font-bold text-white mb-2 leading-tight ${isDesktop ? 'text-4xl md:text-5xl lg:text-6xl' : 'text-3xl'}`}>
            {currentMovie.title}
          </h2>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              <span className="text-accent-yellow text-lg">★</span>
              <span className="text-white font-bold">{currentMovie.rating}</span>
            </div>
            <span className="text-white/40">|</span>
            <span className="text-white/60 text-sm">{currentMovie.duration}</span>
          </div>

          <p className={`text-white/70 mb-6 ${isDesktop ? 'text-base lg:text-lg max-w-xl' : 'text-sm line-clamp-2'}`}>
            {currentMovie.description}
          </p>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-accent-yellow text-dark-900 font-bold rounded-xl hover:shadow-lg hover:shadow-accent-yellow/30 transition-all"
            >
              <Play size={18} fill="currentColor" />
              Play
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleWatchlist(currentMovie)}
              className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm text-white font-medium rounded-xl border border-white/20 hover:bg-white/20 transition-all"
            >
              {inWatchlist ? <Check size={18} /> : <Plus size={18} />}
              {inWatchlist ? 'Added' : 'Watchlist'}
            </motion.button>

            <Link to={`/movie/${currentMovie.id}`}>
              <motion.button
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 py-3 text-white/80 hover:text-white transition-all"
              >
                More Info <ChevronRight size={16} />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {validMovies.length > 1 && (
          <div className="flex items-center gap-2 mt-6 justify-center">
            {validMovies.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-6 bg-accent-yellow' : 'w-1.5 bg-white/30'}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroBanner;
