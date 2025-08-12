import React from 'react';
import './MovieCard.css';
import RatingStars from './RatingStars';

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <h2>{movie.title} ({movie.year})</h2>
      <p>{movie.description}</p>
      <RatingStars />
    </div>
  );
};

export default MovieCard;
