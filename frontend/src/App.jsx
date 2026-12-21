import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Categories from './pages/Categories';
import MovieDetails from './pages/MovieDetails';
import SearchResults from './pages/SearchResults';
import ImageGallery from './pages/ImageGallery';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';

function App() {
  return (
    <Router>
      <div className="App min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/categories/:genre?" element={<Categories />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/gallery" element={<ImageGallery />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={
              <section className="container-padding py-32 text-center">
                <h1 className="mb-3 text-3xl font-bold">Page not found</h1>
                <p className="mb-6 text-gray-400">The page you requested does not exist.</p>
                <Link to="/" className="btn-primary inline-block">Return home</Link>
              </section>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;