import React from 'react';
import { motion } from 'framer-motion';
import { BookmarkX } from 'lucide-react';
import { useMovies } from '../../context/MovieContext';
import MovieCard from '../common/MovieCard';

const WatchlistView = ({ isDesktop }) => {
  const { watchlist } = useMovies();

  if (watchlist.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 px-4 md:px-8 lg:px-12"
      >
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-dark-700/50 flex items-center justify-center mb-4">
          <BookmarkX size={32} className="text-white/30" />
        </div>
        <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Your watchlist is empty</h3>
        <p className="text-white/50 text-sm md:text-base text-center max-w-md">
          Start adding movies you want to watch later by tapping the bookmark icon
        </p>
      </motion.div>
    );
  }

  return (
    <div className="px-4 md:px-8 lg:px-12 py-4 md:py-6">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6"
      >
        My Watchlist
        <span className="text-white/40 text-sm ml-2">({watchlist.length})</span>
      </motion.h2>

      <div className={`gap-3 md:gap-4 ${isDesktop ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}`}>
        {watchlist.map((movie, i) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <MovieCard movie={movie} index={i} variant="horizontal" isDesktop={isDesktop} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WatchlistView;
