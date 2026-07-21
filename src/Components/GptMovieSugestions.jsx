import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";
import { motion, AnimatePresence } from "framer-motion";

const GptMovieSugestions = () => {
  const { movieNames, movieResults } = useSelector((store) => store.gpt);

  if (!movieNames) return null;

  return (
    <div className="p-4 text-white bg-black">
      <div>
        <AnimatePresence>
          {movieNames.map((movieName, index) => (
            <motion.div
              key={movieName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
                ease: "easeIn",
              }}
            >
              <MovieList title={movieName} movies={movieResults[index]} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GptMovieSugestions;
