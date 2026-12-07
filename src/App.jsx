import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Favorites from "./components/Favorites";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_URL = "https://www.omdbapi.com/";

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("movieFavorites")) || [];
  });
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("movieFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const searchMovies = async (page = 1) => {
    if (!searchTerm.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");
    setMovies([]);
    setCurrentPage(page);

    try {
      const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie&page=${page}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(Number(data.totalResults));
      } else {
        setError(data.Error);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (item) => item.imdbID === movie.imdbID
      );

      return exists
        ? prev.filter((item) => item.imdbID !== movie.imdbID)
        : [...prev, movie];
    });
  };

  const showMovieDetails = async (id) => {
    try {
      const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error);
      }
    } catch (err) {
      setError("Unable to load movie details.");
    }
  };

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="app">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="main-content">
        {activeTab === "home" ? (
          <>
            <section className="hero">
              <p className="hero-tag">YOUR CINEMA UNIVERSE</p>
              <h1>Discover Your Next <span>Favorite Movie</span></h1>
              <p>Explore movies, ratings and cinematic stories.</p>

              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onSearch={() => searchMovies(1)}
              />
            </section>

            {loading && <p className="status">Loading movies...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && movies.length > 0 && (
              <>
                <h2 className="section-title">
                  Search Results
                </h2>

                <div className="movie-grid">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      onSelect={showMovieDetails}
                      isFavorite={favorites.some(
                        (item) => item.imdbID === movie.imdbID
                      )}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>

                <div className="pagination">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => searchMovies(currentPage - 1)}
                  >
                    Previous
                  </button>

                  <span>
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    disabled={currentPage >= totalPages}
                    onClick={() => searchMovies(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              </>
            )}
          </>
        ) : (
          <Favorites
            favorites={favorites}
            onSelect={showMovieDetails}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;