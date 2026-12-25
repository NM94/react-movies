import 'modern-normalize';
import styles from "./App.module.css"
import { useCallback, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import  ErrorMessage  from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";
import MovieModal from "../MovieModal/MovieModal";
import { fetchMovies } from "../../sevrices/movieServices";
import type { Movie } from "../../types/movie";


export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearch = async (query: string) => {
  setMovies([]);
  setIsLoading(true);
  setIsError(false);

  try {
    const results = await fetchMovies({ query });

    if (results.length === 0) {
      toast.error("No movies found for your request.");
      return;
    }

    setMovies(results);
  } catch (error) {
    setIsError(true);
    console.error(error);
  } finally {
    setIsLoading(false);
  }
  };
  
  const handleCloseModal = useCallback(() => {
  setSelectedMovie(null);
}, []);

  return (
    <div className={styles.app}>
      <Toaster position="top-right" />

      <SearchBar onSubmit={handleSearch} />

{isLoading ? (
  <Loader />
) : isError ? (
  <ErrorMessage />
) : (
  <MovieGrid
    movies={movies}
    onSelect={setSelectedMovie}
  />
)}

{selectedMovie && (
  <MovieModal
    movie={selectedMovie}
    onClose={handleCloseModal}
  />
)}
    </div>
  );
}

