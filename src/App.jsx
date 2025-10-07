import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieList from './components/MovieList.jsx'; 
import SearchBar from './components/SearchBar.jsx';
import MovieDetail from './components/MovieDetails.jsx';
import FilterBar from './components/FilterBar.jsx';
import './styles/App.css';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [query, setQuery] = useState('fast');
  const [sortOption, setSortOption] = useState('year-desc');
  const apiKey = 'c2123f42';

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`
        );
        setMovies(response.data.Search || []);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
    };

    fetchMovies();
  }, [query]);

  useEffect(() => {
    const sorted = [...movies].sort((a, b) => {
      switch (sortOption) {
        case 'year-asc':
          return a.Year.localeCompare(b.Year);
        case 'year-desc':
          return b.Year.localeCompare(a.Year);
        case 'title-asc':
          return a.Title.localeCompare(b.Title);
        case 'title-desc':
          return b.Title.localeCompare(a.Title);
        default:
          return 0;
      }
    });
    setFilteredMovies(sorted);}, [movies, sortOption]);

  return (
    <div className="app-container">
      <header>
        <h1>GREATEST TOP MOVIES</h1>
        <SearchBar onSearch={setQuery} />
        <FilterBar onSortChange={setSortOption} />
      </header>

      <Routes>
        <Route path="/" element={<MovieList movies={filteredMovies} />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </div>
  );
}

export default App;