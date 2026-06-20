import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Bookmark, BookmarkCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMovies } from '../../context/MovieContext';
import { use3DEffect } from '../../hooks/use3DEffect';

const MovieCard = ({ movie, index = 0, variant = 'default', isDesktop = false }) => {
  const { toggleWatchlist, isInWatchlist } = useMovies();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const card3DRef = use3DEffect(10);
  const inWatchlist = isInWatchlist(movie.id);

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const posterUrl = imageError || !movie.poster 
    ? 'https://via.placeholder.com/500x750/1a1a2e/ffffff?text=No+Image'
    : movie.poster;

  if (variant === 'horizontal') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link to={`/movie/${movie.id}`} className="block">
          <div className="flex gap-4 p-3 md:p-4 rounded-2xl bg-dark-800/50 border border-white/5 hover:border-accent-yellow/30 transition-all duration-500 hover:bg-dark-700/50 group">
            <div className="relative w-20 h-28 md:w-24 md:h-32 lg:w-28 lg:h-36 flex-shrink-0 rounded-xl overflow-hidden bg-dark-700">
              {!imageLoaded && <div className="absolute inset-0 skeleton" />}
              <img
                src={posterUrl}
                alt={movie.title}
                className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
                onError={handleImageError}
                loading="lazy"
              />
            </div>
            <div className="flex-1 min-w-0 py-1">
              <h3 className="font-semibold text-white truncate group-hover:text-accent-yellow transition-colors text-sm md:text-base">
                {movie.title}
              </h3>
              <p className="text-xs md:text-sm text-white/50 mt-1">
                {movie.year} {movie.duration !== 'N/A' && `· ${movie.duration}`}
              </p>
              <p className="text-xs text-white/40 mt-1 line-clamp-1">
                {movie.genre.slice(0, 3).join(', ')}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <Star size={14} className="text-accent-yellow fill-accent-yellow" />
                <span className="text-sm font-bold text-accent-yellow">{movie.rating}</span>
              </div>
            </div>
            <button
              onClick={handleWatchlistClick}
              className="p-2 self-start text-white/30 hover:text-accent-yellow transition-colors"
            >
              {inWatchlist ? (
                <BookmarkCheck size={20} className="text-accent-yellow" />
              ) : (
                <Bookmark size={20} />
              )}
            </button>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="movie-card-3d group"
      ref={card3DRef}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="relative rounded-2xl overflow-hidden shadow-depth-3 hover:shadow-depth-5 transition-shadow duration-500">
          <div className="poster-3d relative aspect-[2/3] overflow-hidden bg-dark-700">
            {!imageLoaded && <div className="absolute inset-0 skeleton" />}
            <img
              src={posterUrl}
              alt={movie.title}
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              onError={handleImageError}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={handleWatchlistClick}
              className="absolute top-3 right-3 p-2 rounded-full bg-dark-900/60 backdrop-blur-sm text-white/70 hover:text-accent-yellow transition-all opacity-0 group-hover:opacity-100"
            >
              {inWatchlist ? (
                <BookmarkCheck size={18} className="text-accent-yellow" />
              ) : (
                <Bookmark size={18} />
              )}
            </motion.button>

            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-accent-yellow text-dark-900 text-xs font-bold rounded-lg">
                  Play
                </span>
                <span className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
                  + Watchlist
                </span>
              </div>
            </div>
          </div>

          <div className="info-3d p-3 md:p-4 bg-dark-800/50 backdrop-blur-sm">
            <h3 className="font-semibold text-sm md:text-base text-white truncate group-hover:text-accent-yellow transition-colors">
              {movie.title}
            </h3>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-xs text-white/50">{movie.year}</span>
              <div className="flex items-center gap-1">
                <Star size={12} className="text-accent-yellow fill-accent-yellow" />
                <span className="text-xs font-bold text-accent-yellow">{movie.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;
