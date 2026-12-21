import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaFilter, FaSearch, FaThLarge, FaList } from 'react-icons/fa';
import MovieCard from '../components/MovieCard';
import MovieImage from '../components/MovieImage';
import { movies } from '../data/mockData';

const durationInMinutes = (duration) => {
  const match = duration.match(/(?:(\d+)h)?\s*(?:(\d+)min)?/);
  return Number(match?.[1] || 0) * 60 + Number(match?.[2] || 0);
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() || '';
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ genre: 'all', year: 'all', duration: 'all' });

  const genres = useMemo(
    () => [...new Set(movies.flatMap((movie) => movie.genre))].sort((a, b) => a.localeCompare(b)),
    [],
  );

  const results = useMemo(() => {
    const term = query.toLowerCase();
    if (!term) return [];

    return movies.filter((movie) => [
      movie.title,
      movie.description,
      movie.director,
      ...movie.genre,
      ...movie.cast,
    ].some((value) => value.toLowerCase().includes(term)));
  }, [query]);

  const filteredResults = useMemo(() => {
    const filtered = results.filter((movie) => {
      if (filters.genre !== 'all' && !movie.genre.includes(filters.genre)) return false;
      if (filters.year !== 'all') {
        const [start, end] = filters.year.split('-').map(Number);
        if (movie.year < start || movie.year > (end || start)) return false;
      }

      const minutes = durationInMinutes(movie.duration);
      if (filters.duration === 'short' && minutes >= 90) return false;
      if (filters.duration === 'medium' && (minutes < 90 || minutes > 120)) return false;
      if (filters.duration === 'long' && minutes <= 120) return false;
      return true;
    });

    switch (sortBy) {
      case 'newest':
        return filtered.sort((a, b) => b.year - a.year);
      case 'oldest':
        return filtered.sort((a, b) => a.year - b.year);
      case 'title':
        return filtered.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return filtered;
    }
  }, [results, filters, sortBy]);

  const activeFilterCount = Object.values(filters).filter((value) => value !== 'all').length
    + (sortBy !== 'relevance' ? 1 : 0);

  const clearFilters = () => {
    setFilters({ genre: 'all', year: 'all', duration: 'all' });
    setSortBy('relevance');
  };

  return (
    <div className="min-h-screen bg-moviebox-dark pt-20">
      <header className="border-b border-gray-800 bg-gradient-to-r from-moviebox-gray to-moviebox-dark">
        <div className="container-padding py-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="mb-2 text-3xl font-bold sm:text-4xl">Search Results</h1>
              <p className="text-gray-400">
                {query ? `${filteredResults.length} results for “${query}”` : 'Enter a movie, person, or genre to search.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-lg bg-moviebox-light p-1">
                <button
                  type="button"
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={`rounded-md p-2 ${viewMode === 'grid' ? 'bg-netflix-red text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  <FaThLarge />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  className={`rounded-md p-2 ${viewMode === 'list' ? 'bg-netflix-red text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  <FaList />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowFilters((visible) => !visible)}
                aria-expanded={showFilters}
                className="flex items-center gap-2 rounded-lg bg-moviebox-light px-4 py-2 hover:bg-gray-700"
              >
                <FaFilter aria-hidden="true" />
                <span>Filters</span>
                {activeFilterCount > 0 && <span className="rounded-full bg-netflix-red px-2 text-xs">{activeFilterCount}</span>}
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-6 grid gap-4 rounded-lg bg-black/20 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-sm text-gray-300">
                Sort by
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="mt-2 w-full rounded bg-moviebox-dark px-3 py-2 text-white">
                  <option value="relevance">Relevance</option>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="title">Title A–Z</option>
                </select>
              </label>
              <label className="text-sm text-gray-300">
                Genre
                <select value={filters.genre} onChange={(event) => setFilters({ ...filters, genre: event.target.value })} className="mt-2 w-full rounded bg-moviebox-dark px-3 py-2 text-white">
                  <option value="all">All genres</option>
                  {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
                </select>
              </label>
              <label className="text-sm text-gray-300">
                Release year
                <select value={filters.year} onChange={(event) => setFilters({ ...filters, year: event.target.value })} className="mt-2 w-full rounded bg-moviebox-dark px-3 py-2 text-white">
                  <option value="all">All years</option>
                  {[...new Set(movies.map((movie) => movie.year))].sort((a, b) => b - a).map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm text-gray-300">
                Runtime
                <select value={filters.duration} onChange={(event) => setFilters({ ...filters, duration: event.target.value })} className="mt-2 w-full rounded bg-moviebox-dark px-3 py-2 text-white">
                  <option value="all">Any runtime</option>
                  <option value="short">Under 90 min</option>
                  <option value="medium">90–120 min</option>
                  <option value="long">Over 120 min</option>
                </select>
              </label>
              {activeFilterCount > 0 && (
                <button type="button" onClick={clearFilters} className="text-left text-sm font-semibold text-red-400 hover:text-red-300 sm:col-span-2 lg:col-span-4">
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      <section className="container-padding py-8">
        {filteredResults.length ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
              {filteredResults.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResults.map((movie) => (
                <Link
                  key={movie.id}
                  to={`/movie/${movie.id}`}
                  className="flex flex-col overflow-hidden rounded-lg bg-moviebox-gray transition-colors hover:bg-moviebox-light sm:flex-row"
                >
                  <MovieImage src={movie.image} title={movie.title} className="aspect-[2/3] w-full sm:aspect-auto sm:h-40 sm:w-28 sm:shrink-0" />
                  <div className="min-w-0 p-4">
                    <h2 className="mb-2 text-xl font-bold">{movie.title}</h2>
                    <p className="mb-2 text-sm text-gray-400">{movie.year} · {movie.rating} · {movie.duration}</p>
                    <p className="line-clamp-2 text-sm text-gray-300">{movie.description}</p>
                    <p className="mt-2 text-xs text-gray-400">{movie.genre.join(' · ')}</p>
                  </div>
                </Link>
              ))}
            </div>
          )
        ) : (
          <div className="mx-auto max-w-xl py-16 text-center">
            <FaSearch className="mx-auto mb-5 text-5xl text-gray-600" aria-hidden="true" />
            <h2 className="mb-2 text-2xl font-bold">{query ? 'No movies found' : 'Start exploring'}</h2>
            <p className="mb-6 text-gray-400">
              {query ? `No catalog titles match “${query}” with the selected filters.` : 'Search by title, genre, actor, or director.'}
            </p>
            <Link to="/movies" className="btn-primary inline-block">Browse all movies</Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default SearchResults;
