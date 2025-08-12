import React from 'react';
import MovieCard from './MovieCard'; // ✅ חובה!
import './MovieList.css';

const movies = [
  {
    id: 1,
    title: 'The Matrix',
    year: 1999,
    description: 'A hacker discovers the truth about reality.',
  },
  {
    id: 2,
    title: 'Inception',
    year: 2010,
    description: 'Dreams within dreams with secrets to steal.',
  }
];

const MovieList = () => {
  return (
    <div className="movie-list">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;