import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaSearch, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

const navigationLinks = [
  { name: 'Home', path: '/' },
  { name: 'Movies', path: '/movies' },
  { name: 'Categories', path: '/categories' },
  { name: 'Gallery', path: '/gallery' },
];

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [location.pathname]);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const renderLinks = (className = '') => navigationLinks.map((item) => (
    <Link
      key={item.path}
      to={item.path}
      aria-current={location.pathname === item.path ? 'page' : undefined}
      className={`rounded px-2 py-2 text-sm transition-colors hover:text-white ${
        location.pathname === item.path ? 'text-white' : 'text-gray-300'
      } ${className}`}
    >
      {item.name}
    </Link>
  ));

  return (
    <motion.nav
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/5 transition-colors duration-300 ${
        isScrolled ? 'bg-moviebox-dark/95 backdrop-blur-md' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="container-padding flex min-h-16 items-center justify-between gap-3 py-3">
        <Link to="/" className="shrink-0 text-2xl font-extrabold tracking-tight text-netflix-red sm:text-3xl">
          MovieBox
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          {renderLinks()}
        </div>

        <div className="flex items-center gap-2">
          <form onSubmit={handleSearch} role="search" className="relative">
            <label htmlFor="movie-search" className="sr-only">Search movies</label>
            <input
              id="movie-search"
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-32 rounded-md bg-moviebox-gray/90 py-2 pl-9 pr-3 text-sm text-white outline-none ring-netflix-red placeholder:text-gray-400 focus:ring-2 sm:w-48 lg:w-64"
            />
            <FaSearch aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400" />
          </form>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            className="rounded p-2 text-white hover:bg-white/10 md:hidden"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-white/10 bg-moviebox-dark px-4 py-3 md:hidden">
          <div className="container-padding flex flex-col">{renderLinks('block')}</div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
