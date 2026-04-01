import React from "react";
import MovieCard from "./Components/MovieCard";

const movies = [
  {
    id: 1,
    title: "Inception",
    year: "2010",
    rating: "8.8",
    poster: "https://m.media-amazon.com/images/I/51s+6WlWZ-L._AC_.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    year: "2014",
    rating: "8.6",
    poster: "https://m.media-amazon.com/images/I/71n58z5t2PL._AC_SL1024_.jpg",
  },
  {
    id: 3,
    title: "Avengers: Endgame",
    year: "2019",
    rating: "8.4",
    poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
  },
];

const App = () => {
  return (
    <div className="min-h-screen bg-gray-800 p-6">
      <h1 className="text-white text-3xl font-bold mb-6 text-center">
        Movie List 🎬
      </h1>

      <div className="flex flex-wrap gap-6 justify-center">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            poster={movie.poster}
            title={movie.title}
            year={movie.year}
            rating={movie.rating}
          />
        ))}
      </div>
    </div>
  );
};

export default App;