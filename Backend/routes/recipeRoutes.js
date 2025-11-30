// routes/recipeRoutes.js
const express = require('express');
const router = express.Router();
const {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  toggleSaveRecipe,
} = require('../controllers/recipeController');

const { protect } = require('../middleware/authMiddleware');
const { uploadToCloudinary } = require('../middleware/uploadMiddleware');

// Public: list & details
router.get('/', getRecipes);
router.get('/:id', getRecipeById);

// Protected routes (create, update, delete, save)
router.post('/', protect, uploadToCloudinary('image'), createRecipe); // multipart -> upload -> controller
router.put('/:id', protect, uploadToCloudinary('image'), updateRecipe);
router.delete('/:id', protect, deleteRecipe);
router.post('/save/:id', protect, toggleSaveRecipe);

module.exports = router;
