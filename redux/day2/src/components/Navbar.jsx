import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="p-10 flex justify-between gap-10 text-2xl">
      <div className="flex gap-10" >
        <div>LOGO</div>
        <div className="flex gap-2.5">
          <NavLink to={"/"} >Home</NavLink>
          <NavLink to={"/shop"}>Shop</NavLink>
          <NavLink to={"/cart"}>Cart</NavLink>
          <NavLink to={"/about"}>About</NavLink>
        </div>
      </div>
      <button>Login</button>
    </div>
  );
};

export default Navbar;
