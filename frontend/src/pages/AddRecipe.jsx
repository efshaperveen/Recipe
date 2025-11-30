import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddRecipe = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [category, setCategory] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const [servings, setServings] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleAddRecipe = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) return toast.error("Please login first");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("cookingTime", cookingTime);
      formData.append("servings", servings);

      if (image) {
        formData.append("image", image);
      }

      // Convert comma-separated to array
      formData.append(
        "ingredients",
        JSON.stringify(ingredients.split(",").map((i) => i.trim()))
      );

      formData.append(
        "steps",
        JSON.stringify(steps.split(",").map((s) => s.trim()))
      );

      const res = await axios.post(
        "http://localhost:3000/api/recipes",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Recipe Added Successfully!");
      navigate("/");

      console.log("Recipe Created:", res.data);

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      console.log("Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">

        <h2 className="text-3xl font-bold mb-6 text-center">Add New Recipe</h2>

        <form className="space-y-5" onSubmit={handleAddRecipe}>
          
          <div>
            <label className="font-medium">Recipe Title</label>
            <input
              type="text"
              className="w-full border p-2 rounded-lg"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Chocolate Cake"
            />
          </div>

          <div>
            <label className="font-medium">Description</label>
            <textarea
              className="w-full border p-2 rounded-lg"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write about your recipe..."
            />
          </div>

          <div>
            <label className="font-medium">Ingredients (comma separated)</label>
            <textarea
              className="w-full border p-2 rounded-lg"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="e.g., milk, sugar, flour"
            />
          </div>

          <div>
            <label className="font-medium">Steps (comma separated)</label>
            <textarea
              className="w-full border p-2 rounded-lg"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder="e.g., mix all, bake for 20 mins"
            />
          </div>

        <div>
  <label className="font-medium">Category</label>
  <select
    className="w-full border p-2 rounded-lg"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="">Select Category</option>
    <option value="Veg">Veg</option>
    <option value="Non-Veg">Non-Veg</option>
  </select>
</div>

          <div>
            <label className="font-medium">Cooking Time (minutes)</label>
            <input
              type="number"
              className="w-full border p-2 rounded-lg"
              value={cookingTime}
              onChange={(e) => setCookingTime(e.target.value)}
              placeholder="e.g., 30"
            />
          </div>

          <div>
            <label className="font-medium">Servings</label>
            <input
              type="number"
              className="w-full border p-2 rounded-lg"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              placeholder="e.g., 4"
            />
          </div>

          <div>
            <label className="font-medium">Recipe Image</label>
            <input
              type="file"
              className="w-full" 
              accept="image/*"
              onChange={handleImageChange}
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-40 mt-3 rounded-lg shadow"
              />
            )}
          </div>

          <button className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700">
            Add Recipe
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddRecipe;

