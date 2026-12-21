import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import MovieImage from './MovieImage';

const HeroSlider = ({ movies }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (movies.length < 2) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [movies.length]);

  if (!movies.length) return null;

  const currentMovie = movies[currentIndex];

  const handleWatchNow = () => {
    if (currentMovie.trailer) {
      window.open(currentMovie.trailer, '_blank', 'noopener,noreferrer');
    } else {
      navigate(`/movie/${currentMovie.id}`);
    }
  };

  return (
    <div className="relative h-[72vh] min-h-[480px] max-h-[760px] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-moviebox-dark via-transparent to-transparent z-10" />
          
          <MovieImage
            src={currentMovie.backdrop}
            title={currentMovie.title}
            type="backdrop"
            loading="eager"
            className="h-full w-full"
          />
          
          <div className="absolute bottom-16 left-5 right-5 z-20 max-w-2xl sm:left-8 md:bottom-20 md:left-16">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              {currentMovie.title}
            </motion.h1>
            
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center space-x-4 mb-4"
            >
              <span className="text-green-500 font-semibold">{currentMovie.rating}</span>
              <span>{currentMovie.year}</span>
              <span>{currentMovie.duration}</span>
            </motion.div>
            
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg mb-6 line-clamp-3"
            >
              {currentMovie.description}
            </motion.p>
            
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex space-x-4"
            >
              <button
                type="button"
                onClick={handleWatchNow}
                className="btn-primary flex items-center space-x-2"
              >
                <FaPlay />
                <span>Watch Now</span>
              </button>
              <button
                type="button"
                onClick={() => navigate(`/movie/${currentMovie.id}`)}
                aria-label={`More information about ${currentMovie.title}`}
                className="rounded-md bg-gray-800/70 p-3 text-white transition-colors hover:bg-gray-800"
              >
                <FaInfoCircle />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="absolute bottom-8 right-8 z-20 flex space-x-2">
        {movies.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Show ${movies[index].title}`}
            aria-current={index === currentIndex ? 'true' : undefined}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-netflix-red w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;