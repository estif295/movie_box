import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaPlay } from 'react-icons/fa';
import { movies } from '../data/mockData';
import MovieCarousel from '../components/MovieCarousel';
import MovieImage from '../components/MovieImage';

const MovieDetails = () => {
  const { id } = useParams();
  const movie = movies.find((item) => item.id === Number(id));

  if (!movie) {
    return (
      <section className="container-padding py-32 text-center">
        <h1 className="mb-3 text-3xl font-bold">Movie not found</h1>
        <p className="mb-6 text-gray-400">That title is not in the MovieBox catalog.</p>
        <Link to="/movies" className="btn-primary inline-block">Browse movies</Link>
      </section>
    );
  }

  const handleWatchNow = () => {
    if (movie.trailer) {
      window.open(movie.trailer, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-moviebox-dark">
      <div className="relative h-[38vh] min-h-[260px] max-h-[480px]">
        <MovieImage
          src={movie.backdrop}
          title={movie.title}
          type="backdrop"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-moviebox-dark via-black/20 to-black/20" />
      </div>

      <div className="container-padding relative z-10 -mt-24 pb-12 sm:-mt-32">
        <div className="grid gap-8 md:grid-cols-[minmax(190px,280px)_1fr]">
          <MovieImage
            src={movie.image}
            title={movie.title}
            className="aspect-[2/3] w-full overflow-hidden rounded-lg shadow-2xl"
          />

          <div className="min-w-0 pt-2 sm:pt-8">
            <h1 className="mb-4 text-3xl font-bold sm:text-4xl">{movie.title}</h1>
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-300">
              <span>{movie.year}</span>
              <span>{movie.rating || 'Not rated'}</span>
              <span>{movie.duration}</span>
              <span>{movie.genre.join(' · ')}</span>
            </div>

            <p className="mb-6 max-w-3xl text-base leading-7 text-gray-300">{movie.description}</p>

            {movie.trailer && (
              <button type="button" onClick={handleWatchNow} className="btn-primary mb-8 inline-flex items-center gap-2">
                <FaPlay aria-hidden="true" />
                <span>Watch trailer</span>
              </button>
            )}

            <dl className="grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="mb-1 font-semibold">Director</dt>
                <dd className="text-gray-400">{movie.director || 'Not available'}</dd>
              </div>
              <div>
                <dt className="mb-1 font-semibold">Cast</dt>
                <dd className="text-gray-400">{movie.cast.join(', ')}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12">
          <MovieCarousel title="More Like This" movies={movies.filter((item) => item.id !== movie.id)} />
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
