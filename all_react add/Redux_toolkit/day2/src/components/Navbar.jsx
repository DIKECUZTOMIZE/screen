import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between bg-gray-500 text-white px-20 py-5">
      <h1>Logo</h1>
      <div className=" flex justify-between gap-10">
        <div className="flex gap-10">
          <NavLink
            to={"/"}
            className={({ isActive }) => (isActive ? "text-red-700" : "")}
          >
            Home
          </NavLink>

          <NavLink
            to={"/about"}
            className={({ isActive }) => (isActive ? "text-red-700" : "")}
          >
            About
          </NavLink>
          <NavLink
            to={"/contact"}
            className={({ isActive }) => (isActive ? "text-red-700" : "")}
          >
            Contact
          </NavLink>
        </div>
      </div>
      <button>Login</button>
    </div>
  );
};

export default Navbar;
