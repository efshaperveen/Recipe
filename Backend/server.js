require('dotenv').config();               // 1) load variables from .env into process.env
const express = require('express');       // 2) import express
const cors = require('cors');             // 3) import CORS middleware
const connectDB = require('./config/db'); // 4) db connection helper
const authRoutes = require('./routes/authRoutes');     // 5) auth routes
const recipeRoutes = require('./routes/recipeRoutes'); // 6) recipe routes
const { errorHandler } = require('./middleware/errorMiddleware'); // 7) error handler

const app = express();                    // 8) create express app

app.use(cors());                          // 9) enable CORS for all origins (adjust in prod)
app.use(express.json());                  // 10) parse JSON body for incoming requests

connectDB();                              // 11) connect to MongoDB

app.get('/', (req, res) => {              // 12) simple root route for healthcheck
  res.send('Recipe API is running');
});

app.use('/api/auth', authRoutes);         // 13) mount auth routes
app.use('/api/recipes', recipeRoutes);    // 14) mount recipe routes

app.use(errorHandler);                    // 15) centralized error middleware

const PORT = process.env.PORT || 5000;    // 16) port value
app.listen(PORT, () => {                  // 17) start server
  console.log(`Server running on port ${PORT}`);
});
