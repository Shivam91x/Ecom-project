import { Link, NavLink } from "react-router-dom";
import React from "react";

const Navbar = ({ search, setSearch, cartCount }) => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">

        <Link to="/" className="text-xl font-bold">
          EcomStore
        </Link>

        <div className="hidden md:block w-1/3">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-md px-3 py-2 text-sm"
          />
        </div>

        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/">Home</NavLink>

          <NavLink to="/cart" className="relative">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-black text-white text-xs px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
