import React from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/mockData';
import MovieImage from '../components/MovieImage';

const ImageGallery = () => {
  const pageSize = 12;
  const [page, setPage] = React.useState(1);

  const visibleMovies = movies.slice(0, page * pageSize);

  React.useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 &&
        visibleMovies.length < movies.length
      ) {
        setPage((p) => p + 1);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleMovies.length]);

  return (
    <div className="min-h-screen bg-moviebox-dark pt-20">
      <div className="container-padding py-8">
        <h1 className="text-4xl font-bold mb-2 text-white">All Movie Posters</h1>
        <p className="text-gray-400 mb-8">Showing {visibleMovies.length} of {movies.length}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {visibleMovies.map(movie => (
            <Link key={movie.id} to={`/movie/${movie.id}`} className="block overflow-hidden rounded-lg bg-gray-900">
              <MovieImage src={movie.image} title={movie.title} className="aspect-[2/3] w-full" />
              <p className="truncate py-2 text-center text-sm text-white">{movie.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;