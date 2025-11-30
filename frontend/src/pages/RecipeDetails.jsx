import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/recipes/${id}`);
         setRecipe(res.data);
      } catch (err) {
        console.log("Error fetching recipe:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  if (!recipe) return <p className="text-center mt-10 text-red-600">Recipe not found!</p>;

  return (
    <div className="max-w-3xl mx-auto p-5">

      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded-xl shadow-lg"
      />

      <h1 className="text-4xl font-bold mt-5">{recipe.title}</h1>
      <p className="text-gray-600 mt-2">{recipe.description}</p>

      <div className="mt-4">
        <span className="px-3 py-1 bg-green-200 rounded-full text-sm">
          {recipe.category}
        </span>
        <span className="ml-3 text-gray-700">
          ⏱ {recipe.cookingTime} mins
        </span>
        <span className="ml-3 text-gray-700">
          👤 {recipe.createdBy?.name}

        </span>
      </div>

      {/* INGREDIENTS */}
      <h2 className="text-2xl font-semibold mt-6">Ingredients</h2>
      <ul className="list-disc ml-6 mt-2 text-gray-700">
        {recipe.ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>

      {/* STEPS */}
      <h2 className="text-2xl font-semibold mt-6">Steps</h2>
      <ol className="list-decimal ml-6 mt-2 text-gray-700">
        {recipe.steps.map((step, idx) => (
          <li key={idx} className="mt-1">
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default RecipeDetails;



