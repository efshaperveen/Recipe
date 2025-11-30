import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  return (
    <Link to={`/recipe/${recipe._id}`}>
      <div className="bg-white shadow-md rounded-xl overflow-hidden hover:scale-[1.03] transition transform duration-200 cursor-pointer">

        {/* Recipe Image */}
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-48 w-full object-cover"
        />

        {/* Text Content */}
        <div className="p-4">
          {/* Title */}
          <h2 className="text-lg font-bold">{recipe.title}</h2>

          {/* Cooking Time */}
          <p className="text-gray-600 text-sm">
            ⏱ {recipe.cookingTime} mins
          </p>

          {/* Author */}
          <p className="text-gray-500 text-xs mt-1">
            👩‍🍳 By {recipe.createdBy?.name || "Unknown"}
          </p>

          {/* View Button */}
          <button
            className="mt-3 w-full bg-yellow-600 text-white py-1.5 rounded-md hover:bg-yellow-700 transition"
            onClick={(e) => e.stopPropagation()} // prevent double click navigation
          >
            View Recipe
          </button>
        </div>

      </div>
    </Link>
  );
};

export default RecipeCard;

