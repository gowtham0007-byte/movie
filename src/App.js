import React, { useState, useEffect } from 'react';
import { Search, AlertCircle, Loader } from 'lucide-react';
import './App.css';

const MovieSearchApp = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiKey] = useState('8f28e504'); 

  const API_BASE_URL = 'https://www.omdbapi.com/';

  const searchMovies = async (query) => {
    if (!query.trim()) {
      setMovies([]);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    setMovies([]);

    try {
      const response = await fetch(
        `${API_BASE_URL}?s=${encodeURIComponent(query)}&type=movie&apikey=${apiKey}`
      );
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search || []);
      } else {
        setError(data.Error || 'No movies found. Try a different search.');
        setMovies([]);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Debounce search
    const timer = setTimeout(() => {
      if (query.trim()) {
        searchMovies(query);
      }
    }, 500);

    return () => clearTimeout(timer);
  };

  const MovieCard = ({ movie }) => (
    <div className="movie-card">
      <div className="movie-poster">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <div className="no-poster">No poster available</div>
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <div className="movie-type">
          <span className="type-badge">{movie.Type}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container">
      <div className="header">
        <h1>Movie Search</h1>
        <p>Discover movies by title</p>
      </div>

      <div className="search-wrapper">
        <div className="search-input-container">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search for a movie..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>

      {error && (
        <div className="error-message">
          <AlertCircle className="error-icon" />
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="loading">
          <Loader className="loader-icon" />
          <span>Loading movies...</span>
        </div>
      )}

      {!loading && movies.length === 0 && searchQuery && !error && (
        <div className="empty-state">
          <p>No movies found. Try another search!</p>
        </div>
      )}

      {!loading && movies.length === 0 && !searchQuery && (
        <div className="empty-state">
          <p>Start searching for a movie to get started</p>
        </div>
      )}

      {movies.length > 0 && (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieSearchApp;