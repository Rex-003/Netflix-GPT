import React from "react";
import MovieCardShimmer from "./MovieCardShimmer";

const MovieListShimmer = () => {
  return (
    <div className="px-6 md:px-12 mb-8">
      <h1 className="text-xl md:text-2xl font-semibold py-4">
        <span className="invisible">Placeholder Title</span>
      </h1>
      <div className="flex gap-2 overflow-x-scroll scrollbar-none scroll-smooth">
        {Array.from({ length: 8 }).map((_, index) => (
          <MovieCardShimmer key={index} />
        ))}
      </div>
    </div>
  );
};

export default MovieListShimmer;
