import React from "react";
import { Heart } from "lucide-react";
import MovieCard from "./MovieCard";

function Favorites({ favorites, onSelect, onToggleFavorite }) {
  return (
    <section className="favorites-section">
      <h2>
        <Heart size={25} color="#ff4d6d" />
        My Favorites
      </h2>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <Heart size={50} />
          <h3>No Favorites Yet</h3>
          <p>Add your favorite movies to see them here.</p>
        </div>
      ) : (
        <div className="movie-grid">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onSelect={onSelect}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;