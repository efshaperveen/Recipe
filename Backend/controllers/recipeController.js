// controllers/recipeController.js
const Recipe = require('../models/recipeModel');

// @route POST /api/recipes
// @desc create recipe
// @access Private
exports.createRecipe = async (req, res, next) => {
  try {
    const { title, description, ingredients, steps, category, cookingTime, servings } = req.body;

    // ingredients/steps might come as comma-separated strings from frontend; normalize them
    const ingredientsArr = Array.isArray(ingredients) ? ingredients : (ingredients || "").split(',').map(i => i.trim()).filter(Boolean);
    const stepsArr = Array.isArray(steps) ? steps : (steps || "").split('||').map(s => s.trim()).filter(Boolean); // use || separator if desired

    const recipe = await Recipe.create({
      title,
      description,
      ingredients: ingredientsArr,
      steps: stepsArr,
      image: req.body.image || '', // set by upload middleware
      category,
      cookingTime,
      servings,
      createdBy: req.user._id,
    });

    res.status(201).json(recipe);
  } catch (err) {
    next(err);
  }
};

// @route GET /api/recipes
// @desc get all recipes (with search + filter + pagination simple)
exports.getRecipes = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', category } = req.query;
    const query = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }

    const skip = (page - 1) * limit;
    const total = await Recipe.countDocuments(query);
    const recipes = await Recipe.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('createdBy', 'name');

    res.json({ total, page: Number(page), pages: Math.ceil(total / limit), recipes });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/recipes/:id
// @desc get single recipe
exports.getRecipeById = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('createdBy', 'name');
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/recipes/:id
// @desc update recipe
// @access Private (only owner)
exports.updateRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    // only owner can update
    if (recipe.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update' });
    }

    const updates = {
      title: req.body.title || recipe.title,
      description: req.body.description || recipe.description,
      ingredients: req.body.ingredients ? (Array.isArray(req.body.ingredients) ? req.body.ingredients : req.body.ingredients.split(',').map(i => i.trim())) : recipe.ingredients,
      steps: req.body.steps ? (Array.isArray(req.body.steps) ? req.body.steps : req.body.steps.split('||').map(s => s.trim())) : recipe.steps,
      image: req.body.image || recipe.image,
      category: req.body.category || recipe.category,
      cookingTime: req.body.cookingTime || recipe.cookingTime,
      servings: req.body.servings || recipe.servings,
    };

    const updated = await Recipe.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/recipes/:id
// @desc delete recipe
// @access Private (only owner)
exports.deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

    if (recipe.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete' });
    }

    await recipe.remove();
    res.json({ message: 'Recipe removed' });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/recipes/save/:id
// @desc Save or unsave recipe for current user
// @access Private
exports.toggleSaveRecipe = async (req, res, next) => {
  try {
    const user = req.user;
    const recipeId = req.params.id;

    const exists = user.savedRecipes?.some(id => id.toString() === recipeId);
    if (exists) {
      // unsave
      user.savedRecipes = user.savedRecipes.filter(id => id.toString() !== recipeId);
    } else {
      // save
      user.savedRecipes = user.savedRecipes ? [...user.savedRecipes, recipeId] : [recipeId];
    }
    await user.save();
    res.json({ savedRecipes: user.savedRecipes });
  } catch (err) {
    next(err);
  }
};
