import axios from "axios";
import type { Movie } from "../types/movie";

const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyODk1ODQ4NTY2NjBkOTAwYmQ1ODVhODY5NGFhM2VhZiIsIm5iZiI6MTc5ODIwNjg2NS40OTYsInN1YiI6IjZiMmU3NTkxYmExNDE5ZTBkZDJiNGViZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.-eIL7mSqR_xvScZM4yqYIxJkgWiQo9-lAYaDN06E3uQ";

const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
});

interface FetchMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

interface FetchMoviesParams {
  query: string;
  page?: number;
}

export const fetchMovies = async ({
  query,
  page = 1,
}: FetchMoviesParams): Promise<Movie[]> => {
  const response = await axiosInstance.get<FetchMoviesResponse>(
    "/search/movie",
    {
      params: {
        query,
        page,
      },
    }
  );

  return response.data.results;
};
