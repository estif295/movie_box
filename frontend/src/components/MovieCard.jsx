import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlay } from 'react-icons/fa';
import { motion } from 'framer-motion';
import MovieImage from './MovieImage';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleWatchNow = () => {
    if (movie.trailer) {
      window.open(movie.trailer, '_blank', 'noopener,noreferrer');
      return;
    }

    navigate(`/movie/${movie.id}`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group min-w-0"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-moviebox-gray">
        <Link to={`/movie/${movie.id}`} aria-label={`View ${movie.title} details`}>
          <MovieImage
            src={movie.image}
            title={movie.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <span className="absolute right-2 top-2 rounded bg-black/75 px-2 py-1 text-xs font-semibold text-white">
          {movie.rating || 'NR'}
        </span>
        <button
          type="button"
          onClick={handleWatchNow}
          aria-label={movie.trailer ? `Watch the ${movie.title} trailer` : `View ${movie.title} details`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-netflix-red text-white opacity-0 shadow-lg transition hover:bg-red-700 focus:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white group-hover:opacity-100"
        >
          <FaPlay size={13} />
        </button>
      </div>

      <div className="mt-3 min-w-0">
        <Link to={`/movie/${movie.id}`} className="block truncate font-semibold hover:text-red-400">
          {movie.title}
        </Link>
        <p className="mt-1 truncate text-sm text-gray-400">
          {movie.year} <span aria-hidden="true">·</span> {movie.genre.join(' · ')}
        </p>
      </div>
    </motion.article>
  );
};

export default MovieCard;
