const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },

    ingredients: [
      {
        // array of strings
        type: String,
        required: true,
      },
    ],

    steps: [
      {
        type: String,
        required: true,
      },
    ],
    
    image: {
      // cloudinary URL
      type: String,
    },

    category: {
      // e.g., "dessert", "main"
      type: String,
    },

    cookingTime: {
      // minutes
      type: Number,
    },

    servings: {
      type: Number,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recipe", recipeSchema);
