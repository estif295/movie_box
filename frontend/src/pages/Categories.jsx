import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaFilm, FaFire, FaTheaterMasks, FaRocket, FaHeart, FaSkull, FaGlobe, FaCompass } from 'react-icons/fa';
import { motion } from 'framer-motion';
import MovieCard from '../components/MovieCard';
import { movies } from '../data/mockData';

const categoryIcons = {
  Action: FaFire,
  Adventure: FaCompass,
  Animation: FaFilm,
  Biography: FaTheaterMasks,
  Crime: FaSkull,
  Drama: FaTheaterMasks,
  Fantasy: FaGlobe,
  Romance: FaHeart,
  'Sci-Fi': FaRocket,
  Thriller: FaSkull,
};

const slugFor = (genre) => genre.toLowerCase().replace(/\s+/g, '-');

const Categories = () => {
  const { genre: routeGenre } = useParams();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = useMemo(() => [...new Set(movies.flatMap((movie) => movie.genre))]
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({
      name,
      count: movies.filter((movie) => movie.genre.includes(name)).length,
      icon: categoryIcons[name] || FaFilm,
    })), []);

  const selectedCategory = categories.find((category) => slugFor(category.name) === routeGenre)?.name || 'all';
  const filteredCategories = categories.filter((category) => category.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredMovies = selectedCategory === 'all'
    ? []
    : movies.filter((movie) => movie.genre.includes(selectedCategory));

  useEffect(() => {
    if (routeGenre && selectedCategory === 'all') navigate('/categories', { replace: true });
  }, [routeGenre, selectedCategory, navigate]);

  const chooseCategory = (name) => {
    navigate(name === 'all' ? '/categories' : `/categories/${slugFor(name)}`);
  };

  return (
    <div className="min-h-screen bg-moviebox-dark pt-20">
      <header className="relative overflow-hidden border-b border-gray-800 bg-gradient-to-r from-red-950 via-moviebox-dark to-moviebox-dark">
        <div className="container-padding py-14 sm:py-20">
          <motion.h1 initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-3 text-4xl font-bold sm:text-5xl">
            Explore Categories
          </motion.h1>
          <p className="max-w-2xl text-base text-gray-300 sm:text-lg">
            Find your next favorite from the genres in our movie collection.
          </p>
        </div>
      </header>

      <section className="container-padding py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="sr-only" htmlFor="category-search">Search genres</label>
          <input
            id="category-search"
            type="search"
            placeholder="Search genres..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full rounded-lg bg-moviebox-gray px-4 py-3 text-white outline-none ring-netflix-red focus:ring-2 sm:max-w-sm"
          />
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-gray-400">{filteredCategories.length} genres</span>
            <div className="flex rounded-lg bg-moviebox-gray p-1">
              <button type="button" onClick={() => setViewMode('grid')} aria-label="Grid view" aria-pressed={viewMode === 'grid'} className={`rounded p-2 ${viewMode === 'grid' ? 'bg-netflix-red' : 'text-gray-400'}`}>
                <span aria-hidden="true">▦</span>
              </button>
              <button type="button" onClick={() => setViewMode('list')} aria-label="List view" aria-pressed={viewMode === 'list'} className={`rounded p-2 ${viewMode === 'list' ? 'bg-netflix-red' : 'text-gray-400'}`}>
                <span aria-hidden="true">☰</span>
              </button>
            </div>
          </div>
        </div>

        <div className={`mb-10 grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
          {filteredCategories.map(({ name, count, icon: Icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => chooseCategory(selectedCategory === name ? 'all' : name)}
              aria-pressed={selectedCategory === name}
              className={`flex min-h-24 items-center gap-4 rounded-xl border bg-gradient-to-br from-moviebox-gray to-moviebox-dark p-5 text-left transition hover:-translate-y-0.5 hover:border-red-500/60 hover:shadow-lg ${
                selectedCategory === name ? 'border-netflix-red' : 'border-gray-800'
              }`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-netflix-red/15 text-xl text-red-400">
                <Icon aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{name}</span>
                <span className="text-sm text-gray-400">{count} {count === 1 ? 'movie' : 'movies'}</span>
              </span>
              <span aria-hidden="true" className="text-xl text-gray-500">›</span>
            </button>
          ))}
        </div>

        {selectedCategory !== 'all' && (
          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">{selectedCategory}</h2>
                <p className="mt-1 text-sm text-gray-400">{filteredMovies.length} titles in this genre</p>
              </div>
              <button type="button" onClick={() => chooseCategory('all')} className="text-sm font-semibold text-red-400 hover:text-red-300">
                Clear genre
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
              {filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Categories;
