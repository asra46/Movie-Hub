import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import MovieDetails from '../components/details/MovieDetails';
import { tmdbApi } from '../services/tmdbApi';
import { useMovies } from '../context/MovieContext';

const DetailsPage = ({ isDesktop }) => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const { loading, setLoading, error, setError } = useMovies();

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await tmdbApi.getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        setError('Failed to load movie details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id, setLoading, setError]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-accent-yellow/30 border-t-accent-yellow rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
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

  return <MovieDetails movie={movie} isDesktop={isDesktop} />;
};

export default DetailsPage;
