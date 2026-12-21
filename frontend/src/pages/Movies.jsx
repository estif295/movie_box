import React, { useState, useMemo } from 'react';
import MovieCard from '../components/MovieCard';
import { movies } from '../data/mockData';

const Movies = () => {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('catalog');
  const [page, setPage] = useState(1);

  // apply simple genre filtering (memoized)
  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      if (filter === 'all') return true;
      return movie.genre.some(g => g.toLowerCase().includes(filter.toLowerCase()));
    });
  }, [filter]);

  // sort filtered list based on sort state (memoized)
  const sortedMovies = useMemo(() => {
    const arr = [...filteredMovies];
    switch (sort) {
      case 'year':
        return arr.sort((a, b) => b.year - a.year);
      case 'catalog':
      default:
        return arr;
    }
  }, [filteredMovies, sort]);

  const pageSize = 8;
  const visibleMovies = sortedMovies.slice(0, page * pageSize);

  return (
    <div className="min-h-screen bg-moviebox-dark pt-20">
      <div className="container-padding py-8">
        <h1 className="text-4xl font-bold mb-8">All Movies</h1>
        
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
              className="bg-moviebox-gray text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-netflix-red"
            >
              <option value="all">All Genres</option>
              <option value="action">Action</option>
              <option value="sci-fi">Sci-Fi</option>
              <option value="drama">Drama</option>
              <option value="crime">Crime</option>
            </select>
            
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="bg-moviebox-gray text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-netflix-red"
            >
              <option value="catalog">Catalog order</option>
              <option value="year">Year</option>
            </select>
          </div>
          
          <p className="text-gray-400">{visibleMovies.length} / {sortedMovies.length} movies</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {visibleMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        {visibleMovies.length < sortedMovies.length && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setPage((current) => current + 1)} className="btn-secondary">
              Load more movies
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;