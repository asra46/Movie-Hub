import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import MovieCard from '../common/MovieCard';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const PopularSection = ({ movies, isDesktop }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section ref={ref} className="py-6 md:py-10 lg:py-12 px-4 md:px-8 lg:px-12">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Popular Movies
        </motion.h2>
        <Link to="/search">
          <motion.span 
            whileHover={{ x: 5 }}
            className="text-accent-yellow text-sm md:text-base font-medium flex items-center gap-1"
          >
            See All <ChevronRight size={16} />
          </motion.span>
        </Link>
      </div>

      <div className={`grid gap-4 ${isDesktop ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5' : 'grid-cols-2'}`}>
        {movies.map((movie, i) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <MovieCard movie={movie} index={i} isDesktop={isDesktop} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PopularSection;
