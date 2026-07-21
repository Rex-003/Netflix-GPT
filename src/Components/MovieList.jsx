import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  if (!movies || movies.length === 0) return null;
  return (
    <div className="px-6 md:px-12 mb-8">
      <h1 className="text-xl md:text-2xl font-semibold text-white py-4">
        {title}
      </h1>
      <div className="flex gap-2 overflow-x-scroll scrollbar-none scroll-smooth">
        {movies.map((movie) => (
          <MovieCard key={movie.id} posterPath={movie?.poster_path} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
