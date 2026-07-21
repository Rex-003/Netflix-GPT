import React from "react";
import GptSearchBar from "./GptSearchBar";
import GptMovieSugestions from "./GptMovieSugestions";

const GptSearch = () => {
  return (
    <div className="bg-black w-screen h-lvh">
      <GptSearchBar />
      <GptMovieSugestions />
    </div>
  );
};

export default GptSearch;
