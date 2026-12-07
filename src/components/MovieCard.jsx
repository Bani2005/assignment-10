import React from "react";
import { Heart, Star, Info } from "lucide-react";

function MovieCard({ movie, onSelect, isFavorite, onToggleFavorite }) {
  return (
    <div className="movie-card">
      <div className="poster-container">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450?text=No+Poster"
          }
          alt={movie.Title}
        />

        <button
          className={`favorite-btn ${isFavorite ? "liked" : ""}`}
          onClick={() => onToggleFavorite(movie)}
          aria-label="Toggle favorite"
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="movie-info">
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>{movie.Year}</span>
          <span>
            <Star size={15} fill="#f5c518" color="#f5c518" />
            {movie.imdbRating || "N/A"}
          </span>
        </div>

        <button
          className="details-btn"
          onClick={() => onSelect(movie.imdbID)}
        >
          <Info size={16} />
          View Details
        </button>
      </div>
    </div>
  );
}

export default MovieCard;