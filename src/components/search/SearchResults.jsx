import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MovieCard from '../common/MovieCard';
import Pagination from '../common/Pagination';

const ITEMS_PER_PAGE = 6;

const SearchResults = ({ movies, query, isDesktop, totalPages = 1 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const pages = Math.ceil(movies.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedMovies = movies.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  if (movies.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 px-4 md:px-8 lg:px-12"
      >
        <div className="w-24 h-24 rounded-full bg-dark-700/50 flex items-center justify-center mb-4">
          <span className="text-4xl">🔍</span>
        </div>
        <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
          {query ? 'No results found' : 'Start searching'}
        </h3>
        <p className="text-white/50 text-sm md:text-base text-center max-w-md">
          {query 
            ? 'Try adjusting your search terms or browse our trending movies'
            : 'Type a movie name to search TMDB database'
          }
        </p>
      </motion.div>
    );
  }

  return (
    <div className="px-4 md:px-8 lg:px-12 py-4 md:py-6">
      <motion.h2 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg md:text-xl font-semibold text-white mb-4 md:mb-6"
      >
        {query ? `Search Results for "${query}"` : 'All Movies'}
        <span className="text-white/40 text-sm ml-2">({movies.length})</span>
      </motion.h2>

      <div className={`gap-3 md:gap-4 ${isDesktop ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}`}>
        {paginatedMovies.map((movie, i) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            index={i} 
            variant="horizontal"
            isDesktop={isDesktop}
          />
        ))}
      </div>

      {pages > 1 && (
        <Pagination 
          currentPage={currentPage} 
          totalPages={pages} 
          onPageChange={setCurrentPage} 
        />
      )}
    </div>
  );
};

export default SearchResults;
