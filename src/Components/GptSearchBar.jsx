import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import lang from "../Utils/languageConstants";
import groq from "../Utils/groqai";
import { API_OPTIONS } from "../Utils/Constants";
import { addGptMoviesResult } from "../Utils/gptSlice";
import MovieCardShimmer from "./MovieCardShimmer";
import MovieListShimmer from "./MovieListShimmer";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const [isSearching, setIsSearching] = useState(false);
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const fetchSearchMovies = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS,
    );
    const json = await data.json();
    return json.results;
  };
  const handleSearch = async (e) => {
    e.preventDefault();
    setIsSearching(true);

    const groqQuery =
      "Act as a Movie Recommendation System and Suggest some movies for the query " +
      searchText.current.value +
      ". Only give me names of 5 movies, comma separated like the example result given ahead. Example result: Gadar, Sholay, Golmaal, Koi Mil Gya, Welcome";

    try {
      const response = await groq.chat.completions.create({
        messages: [{ role: "user", content: groqQuery }],
        model: "openai/gpt-oss-20b",
      });

      const gptMovies = response?.choices[0]?.message?.content.split(",");
      const promiseArray = gptMovies.map((movie) => fetchSearchMovies(movie));
      // This is imoortant we will get an array of promises as map will immediately run all the 5 commands but fetch take time to get the data and the response so we will use here Promise.all
      const resolvedTmdbData = await Promise.all(promiseArray);
      dispatch(
        addGptMoviesResult({
          movieNames: gptMovies,
          movieResults: resolvedTmdbData,
        }),
      );
    } catch (error) {
      console.error("GPT search failed:", error);
    } finally {
      setIsSearching(false);
    }
  };
  return (
    <div className="flex flex-col items-center px-4 py-[10%]">
      <form
        onSubmit={handleSearch}
        className={`flex w-full max-w-2xl rounded-full bg-neutral-900/80 border transition-all duration-300 ${
          isSearching
            ? "border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-pulse"
            : "border-neutral-700 shadow-none focus-within:border-red-600 focus-within:shadow-[0_0_16px_rgba(220,38,38,0.4)]"
        }`}
      >
        <input
          ref={searchText}
          type="text"
          placeholder={lang[langKey].gptSearchPlaceholder}
          className="flex-1 bg-transparent text-white placeholder-neutral-400 text-sm md:text-base px-5 py-3 rounded-l-full outline-none"
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-red-700 hover:bg-red-600 active:scale-95 text-white font-medium text-sm md:text-base px-6 py-3 rounded-r-full transition-all duration-200"
        >
          {isSearching ? (
            <svg
              className="animate-spin h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          ) : (
            lang[langKey].search
          )}
        </button>
      </form>
      {isSearching && (
        <div className="w-dvw mt-35 py-10 bg-black">
          {Array.from({ length: 5 }).map((_, rowIndex) => (
            <MovieListShimmer key={rowIndex} />
          ))}
        </div>
      )}
    </div>
  );
};

export default GptSearchBar;
