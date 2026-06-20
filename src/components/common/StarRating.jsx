import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const StarRating = ({ rating, maxRating = 10, size = 16 }) => {
  const normalizedRating = (rating / maxRating) * 5;
  const fullStars = Math.floor(normalizedRating);
  const partialStar = normalizedRating - fullStars;

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1, type: 'spring' }}
        >
          <div className="relative">
            <Star size={size} className="text-white/20" strokeWidth={1.5} />
            {i < fullStars && (
              <div className="absolute inset-0 overflow-hidden">
                <Star size={size} className="text-accent-yellow fill-accent-yellow" strokeWidth={1.5} />
              </div>
            )}
            {i === fullStars && partialStar > 0 && (
              <div 
                className="absolute inset-0 overflow-hidden" 
                style={{ width: `${partialStar * 100}%` }}
              >
                <Star size={size} className="text-accent-yellow fill-accent-yellow" strokeWidth={1.5} />
              </div>
            )}
          </div>
        </motion.div>
      ))}
      <span className="ml-1.5 text-sm font-bold text-accent-yellow">{rating}</span>
    </div>
  );
};

export default StarRating;
