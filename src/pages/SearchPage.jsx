import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import SearchResults from '../components/search/SearchResults';
import { tmdbApi } from '../services/tmdbApi';
import { useMovies } from '../context/MovieContext';

const SearchPage = ({ isDesktop }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const { loading, setLoading, error, setError } = useMovies();

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim()) {
        setLoading(true);
        setError(null);
        try {
          const data = await tmdbApi.searchMovies(query);
          setResults(data.movies);
          setTotalPages(data.totalPages);
        } catch (err) {
          setError('Search failed. Please try again.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
        setTotalPages(0);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [query, setLoading, setError]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={`${isDesktop ? 'pt-4' : 'pt-14'} pb-20 lg:pb-8 min-h-screen`}
    >
      <div className={`sticky top-0 z-40 bg-dark-900/95 backdrop-blur-xl px-4 md:px-8 lg:px-12 py-4 border-b border-white/5 ${isDesktop ? 'lg:static lg:bg-transparent lg:border-none' : ''}`}>
        <div className="relative max-w-2xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-accent-yellow/30 border-t-accent-yellow rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="text-center py-10">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={() => setQuery('')}
            className="px-6 py-2 bg-accent-yellow text-dark-900 font-bold rounded-xl"
          >
            Clear Search
          </button>
        </div>
      )}

      {!loading && !error && (
        <SearchResults movies={results} query={query} isDesktop={isDesktop} totalPages={totalPages} />
      )}
    </motion.div>
  );
};

export default SearchPage;
