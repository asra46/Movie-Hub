import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Play, Plus, Check, Clock, Calendar } from 'lucide-react';
import { useMovies } from '../../context/MovieContext';
import StarRating from '../common/StarRating';

const MovieDetails = ({ movie, isDesktop }) => {
  const navigate = useNavigate();
  const { toggleWatchlist, isInWatchlist } = useMovies();
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-white/50">Movie not found</p>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(movie.id);
  const watchlistBtnClass = inWatchlist 
    ? 'bg-accent-yellow/10 border-accent-yellow/30 text-accent-yellow' 
    : 'bg-white/10 border-white/20 text-white hover:bg-white/20';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-20 lg:pb-8"
    >
      {/* Hero Image */}
      <div className={`relative overflow-hidden ${isDesktop ? 'h-[60vh] lg:h-[70vh]' : 'h-[50vh]'}`}>
        {!imageLoaded && <div className="absolute inset-0 skeleton" />}
        <motion.img
          src={movie.backdrop}
          alt={movie.title}
          className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />

        <div className="absolute top-0 left-0 right-0 p-4 md:p-6 lg:p-8 flex items-center justify-between">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-dark-900/50 backdrop-blur-sm text-white hover:bg-dark-900/70 transition-all"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full bg-dark-900/50 backdrop-blur-sm text-white hover:bg-dark-900/70 transition-all"
          >
            <Share2 size={20} />
          </motion.button>
        </div>

        <motion.div 
          className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16 flex items-end justify-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 hover:bg-accent-yellow/20 hover:border-accent-yellow/50 transition-all"
          >
            <Play size={28} className="text-white ml-1" fill="white" />
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 lg:px-12 -mt-4 relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className={`${isDesktop ? 'max-w-4xl' : ''}`}
        >
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">{movie.title}</h1>

          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="text-white/60 text-sm flex items-center gap-1">
              <Calendar size={14} /> {movie.year}
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/60 text-sm flex items-center gap-1">
              <Clock size={14} /> {movie.duration}
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/60 text-sm">PG-13</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={movie.rating} />
            <span className="text-white/40 text-sm">/10</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genre.map((g) => (
              <span key={g} className="genre-tag">{g}</span>
            ))}
          </div>

          <p className="text-white/70 text-sm md:text-base leading-relaxed mb-6">
            {movie.description}
          </p>

          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-2">
              <span className="text-white/40 text-sm w-16 flex-shrink-0">Director</span>
              <span className="text-white text-sm md:text-base">{movie.director}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-white/40 text-sm w-16 flex-shrink-0">Stars</span>
              <span className="text-white text-sm md:text-base">{movie.cast.join(', ')}</span>
            </div>
          </div>

          <div className="flex gap-3 mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 py-3.5 px-8 bg-accent-yellow text-dark-900 font-bold rounded-xl hover:shadow-lg hover:shadow-accent-yellow/30 transition-all"
            >
              <Play size={18} fill="currentColor" />
              Play Trailer
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleWatchlist(movie)}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium transition-all border ${watchlistBtnClass}`}
            >
              {inWatchlist ? <Check size={18} /> : <Plus size={18} />}
              {inWatchlist ? 'Added' : 'Watchlist'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MovieDetails;
