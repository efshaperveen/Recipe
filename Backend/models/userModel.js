const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,            // name required
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,              // unique email
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  savedRecipes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
    },
  ],
}, { timestamps: true });       // createdAt, updatedAt

module.exports = mongoose.model('User', userSchema);
