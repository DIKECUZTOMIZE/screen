import React, { useState } from "react";
import { NavLink } from "react-router";

const App = () => {
  let [open, setOpen] = useState(false);
  return (
    <div className="h-screen w-screen ">
      <div className=" h-20 w-full bg-red-700 flex justify-center px-20 items-center ">
        <h1 className="absolute top-5 left-10">Logo</h1>
        <div className="flex gap-10">
          <p>Home</p>
          <p>About</p>
          <p>Contact</p>
        </div>

        <div
          onClick={() => {
            setOpen((prev) => !prev);
          }}
          className="flex gap-1 flex-col absolute right-10 z-10"
        >
          <span className="h-[2px] w-[20px] bg-black"></span>
          <span className="h-[2px] w-[20px] bg-black"></span>
          <span className="h-[2px] w-[20px] bg-black"></span>
        </div>

        {/* ${open? "translate-x-0" : "-translate-x-full"} */}
        <div
          className={`h-screen ${open ? "translate-x-0" : "translate-x-full"}  z-100 w-64 transition-transform duration-300  bg-amber-50 absolute right-0 top-0`}
        >
          <div className=" text-center p-5 bg-blue-400 flex gap-20">
            <h1>Side Bar Menu</h1>
            <button onClick={() => setOpen(false)}>back</button>
          </div>
          <div className="text-center">
            <NavLink to={"/"}>
              <p>Home</p>
            </NavLink>
            <NavLink to={"/about"}>
              <p>About</p>
            </NavLink>
            <p>Contact</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
