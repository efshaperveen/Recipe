// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

/*
  Simple responsive navbar using tailwind.
  - Left: Brand
  - Middle: links (hidden on small)
  - Right: Auth buttons
*/
export default function Navbar() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold">
            R
          </div>
          <span className="text-xl font-semibold">RecipeBox</span>
        </Link>

        {/* Links (desktop) */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-gray-900 font-semibold">Home</Link>
          <Link to="/add" className="text-gray-700 hover:text-gray-900 font-semibold">Add Recipe</Link>
          {/* <Link to="/recipe/:id" className="text-gray-700 hover:text-gray-900 font-semibold">Saved</Link> */}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 border rounded-md text-sm hover:bg-gray-100">Login</Link>
          <Link to="/register" className="px-4 py-2 bg-yellow-500 text-white rounded-md text-sm hover:bg-yellow-600">Sign up</Link>
        </div>
      </div>
    </header>
  );
}
