import React from "react";

const MovieCard = ({ poster, title, year, rating }) => {
  return (
    <div className="bg-gray-900 text-white rounded-2xl shadow-lg overflow-hidden w-52 hover:scale-105 transition-transform duration-300">
      <img
        src={poster}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold truncate">{title}</h2>

        <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
          <span>{year}</span>
          <span className="bg-yellow-500 text-black px-2 py-1 rounded-md font-semibold">
            ⭐ {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;