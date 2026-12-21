import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="mt-auto border-t border-gray-800 bg-moviebox-dark">
    <div className="container-padding flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link to="/" className="text-2xl font-extrabold text-netflix-red">MovieBox</Link>
        <p className="mt-2 text-sm text-gray-500">Discover a movie worth watching.</p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400">
        <Link to="/movies" className="hover:text-white">Movies</Link>
        <Link to="/categories" className="hover:text-white">Categories</Link>
        <Link to="/gallery" className="hover:text-white">Gallery</Link>
      </nav>
      <p className="max-w-sm text-xs leading-5 text-gray-500">
        Movie artwork provided by{' '}
        <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer" className="underline hover:text-gray-300">TMDB</a>.
        MovieBox is not endorsed or certified by TMDB.
      </p>
      <span className="text-xs text-gray-500">© {new Date().getFullYear()} MovieBox</span>
    </div>
  </footer>
);

export default Footer;
