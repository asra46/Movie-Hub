import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getVisiblePages = () => {
    const pages = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center gap-2 py-6"
    >
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="p-2 rounded-full bg-dark-700/50 text-white/50 hover:text-white hover:bg-dark-600/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <ChevronLeft size={18} />
      </motion.button>

      {getVisiblePages().map((page) => (
        <motion.button
          key={page}
          whileTap={{ scale: 0.9 }}
          onClick={() => onPageChange(page)}
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
            page === currentPage
              ? 'bg-accent-yellow text-dark-900 shadow-lg shadow-accent-yellow/30'
              : 'bg-dark-700/50 text-white/60 hover:bg-dark-600/50 hover:text-white'
          }`}
        >
          {page}
        </motion.button>
      ))}

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="p-2 rounded-full bg-dark-700/50 text-white/50 hover:text-white hover:bg-dark-600/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <ChevronRight size={18} />
      </motion.button>
    </motion.div>
  );
};

export default Pagination;
