import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroBanner from '../components/home/HeroBanner';
import TrendingSection from '../components/home/TrendingSection';
import PopularSection from '../components/home/PopularSection';
import { tmdbApi } from '../services/tmdbApi';
import { useMovies } from '../context/MovieContext';

const HomePage = ({ isDesktop }) => {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const { loading, setLoading, error, setError } = useMovies();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [trendingData, popularData] = await Promise.all([
          tmdbApi.getTrending('week'),
          tmdbApi.getPopular()
        ]);
        setTrending(trendingData.movies.slice(0, 8));
        setPopular(popularData.movies.slice(0, 12));
      } catch (err) {
        setError('Failed to load movies. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setLoading, setError]);

  if (loading && trending.length === 0) {
    return (
      <div className={`${isDesktop ? 'pt-0' : 'pt-14'} pb-20 flex items-center justify-center min-h-screen`}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-accent-yellow/30 border-t-accent-yellow rounded-full animate-spin" />
          <p className="text-white/50 text-sm">Loading movies...</p>
        </div>
      </div>
    );
  }

  if (error && trending.length === 0) {
    return (
      <div className={`${isDesktop ? 'pt-0' : 'pt-14'} pb-20 flex items-center justify-center min-h-screen`}>
        <div className="text-center px-4">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-accent-yellow text-dark-900 font-bold rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={`${isDesktop ? 'pt-0' : 'pt-14'} pb-20 lg:pb-8`}
    >
      <HeroBanner movies={trending.slice(0, 5)} isDesktop={isDesktop} />
      <TrendingSection movies={trending} isDesktop={isDesktop} />
      <PopularSection movies={popular} isDesktop={isDesktop} />
    </motion.div>
  );
};

export default HomePage;
