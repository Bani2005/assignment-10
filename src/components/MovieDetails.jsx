import React from "react";
import { X, Star, Calendar, Clock, Film } from "lucide-react";

function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="movie-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="details-content">
          <img
            className="details-poster"
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450?text=No+Poster"
            }
            alt={movie.Title}
          />

          <div className="details-text">
            <h2>{movie.Title}</h2>

            <p className="movie-plot">
              {movie.Plot || "No description available."}
            </p>

            <p><Calendar size={17} /> {movie.Year}</p>
            <p><Clock size={17} /> {movie.Runtime}</p>
            <p><Film size={17} /> {movie.Genre}</p>
            <p><Star size={17} color="#f5c518" /> IMDb: {movie.imdbRating}</p>

            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Language:</strong> {movie.Language}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;