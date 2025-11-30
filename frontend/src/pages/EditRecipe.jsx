import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState(""); // comma separated string
  const [steps, setSteps] = useState("");
  const [category, setCategory] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const [servings, setServings] = useState("");
  const [imageFile, setImageFile] = useState(null); // new file (optional)
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/recipes/${id}`);
        const r = res.data;
        // populate fields - backend returns recipe object directly
        setTitle(r.title || "");
        setDescription(r.description || "");
        setIngredients((r.ingredients && r.ingredients.join(", ")) || "");
        setSteps((r.steps && r.steps.join(", ")) || "");
        setCategory(r.category || "");
        setCookingTime(r.cookingTime || "");
        setServings(r.servings || "");
        setPreview(r.image || "");
      } catch (err) {
        console.error("Could not load recipe for edit:", err);
        toast.error("Could not load recipe");
      } finally {
        setLoading(false);
      }
    };

    loadRecipe();
  }, [id]);

  const handleImageChange = (e) => {
    const f = e.target.files[0];
    setImageFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login");
        setSaving(false);
        return;
      }

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("cookingTime", cookingTime);
      formData.append("servings", servings);

      // ingredients/steps need to be arrays — backend accepts arrays or comma-separated strings
      formData.append("ingredients", JSON.stringify(ingredients.split(",").map(i => i.trim()).filter(Boolean)));
      formData.append("steps", JSON.stringify(steps.split(",").map(s => s.trim()).filter(Boolean)));

      // only append new image when user selected one
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await axios.put(`http://localhost:3000/api/recipes/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Recipe updated");
      navigate(`/recipe/${id}`);
    } catch (err) {
      console.error("Update failed:", err);
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading recipe...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Edit Recipe</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="font-medium">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border p-2 rounded" />
          </div>

          <div>
            <label className="font-medium">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border p-2 rounded" />
          </div>

          <div>
            <label className="font-medium">Ingredients (comma separated)</label>
            <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} className="w-full border p-2 rounded" />
          </div>

          <div>
            <label className="font-medium">Steps (comma separated)</label>
            <textarea value={steps} onChange={(e) => setSteps(e.target.value)} className="w-full border p-2 rounded" />
          </div>

          <div>
            <label className="font-medium">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border p-2 rounded">
              <option value="">Select</option>
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
              <option value="Dessert">Dessert</option>
              <option value="Breakfast">Breakfast</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-medium">Cooking Time (mins)</label>
              <input type="number" value={cookingTime} onChange={(e) => setCookingTime(e.target.value)} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="font-medium">Servings</label>
              <input type="number" value={servings} onChange={(e) => setServings(e.target.value)} className="w-full border p-2 rounded" />
            </div>
          </div>

          <div>
            <label className="font-medium">Recipe Image (choose to replace)</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="w-full" />
            {preview && <img src={preview} alt="preview" className="w-40 mt-3 rounded shadow" />}
          </div>

          <button disabled={saving} className="w-full bg-yellow-500 text-white py-2 rounded">
            {saving ? "Saving..." : "Update Recipe"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditRecipe;
