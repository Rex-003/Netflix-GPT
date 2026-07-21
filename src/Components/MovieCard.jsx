import React from "react";
import { CDN_URL } from "../Utils/Constants";

const MovieCard = ({ posterPath }) => {
  if (!posterPath) return null;

  return (
    <div className="w-40 aspect-2/3 cursor-pointer transition-transform duration-300 ease-out hover:scale-110 hover:z-10 pr-4 shrink-0">
      <img
        className="rounded-lg w-full h-full object-cover"
        src={CDN_URL + posterPath}
        alt="movie card"
      />
    </div>
  );
};

export default MovieCard;
