import React from 'react';
import { motion } from 'framer-motion';
import WatchlistView from '../components/watchlist/WatchlistView';

const WatchlistPage = ({ isDesktop }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={`${isDesktop ? 'pt-4' : 'pt-14'} pb-20 lg:pb-8 min-h-screen`}
    >
      <WatchlistView isDesktop={isDesktop} />
    </motion.div>
  );
};

export default WatchlistPage;
