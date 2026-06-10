// components/Navbar.jsx

import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { MyStore } from "../Context/ContextApi";

const Navbar = () => {
  let navigate = useNavigate();

  let { cartCount } = useContext(MyStore);
  return (
    <div className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg">
      {/* Logo */}
      <NavLink to={"/"}>
        <h1 className="text-3xl font-bold tracking-wide cursor-pointer">
          🛒 Shop
        </h1>
      </NavLink>

      {/* Links */}
      <div className="flex gap-8 text-lg font-medium">
        {/*Home  */}
        <NavLink
          className={({ isActive }) => (isActive ? "text-red-400" : "")}
          to={"/"}
        >
          <p className="cursor-pointer hover:text-amber-400 transition">Home</p>
        </NavLink>

        {/* Products List */}
        <NavLink
          className={({ isActive }) => (isActive ? "text-red-400" : "")}
          to={"/products"}
        >
          <p className="cursor-pointer hover:text-amber-400 transition">
            Products
          </p>
        </NavLink>

        {/* Cart with Count */}
        <NavLink
          className={({ isActive }) => (isActive ? "text-red-400" : "")}
          to={"/cart"}
        >
          <div className="relative cursor-pointer hover:text-amber-400 transition">
            Cart 🛍️
            {/* Count Badge */}
            <span className="absolute -top-2 -right-4 bg-red-500 text-xs px-2 rounded-full">
              {cartCount}
            </span>
          </div>
        </NavLink>

        <NavLink
          className={({ isActive }) => (isActive ? "text-red-400" : "")}
          to={"/contact"}
        >
          <div className="relative cursor-pointer hover:text-amber-400 transition">
            Contact
          </div>
        </NavLink>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/auth/")}
          className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
        >
          Login
        </button>

        <button className="bg-amber-500 px-4 py-1 rounded hover:bg-amber-600 transition">
          Signup
        </button>
      </div>
    </div>
  );
};

export default Navbar;
