import React, { useContext, useState } from "react";
import { NavLink } from "react-router";
import { MyStore } from "../context/contextProvider";

const Navbar = () => {
  let { setFilterItem } = useContext(MyStore);
  const [open, setOpen] = useState(false);

  let handleChange = (e) => {
    const { name, value } = e.target;
    setFilterItem((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className=" bg-gray-400 p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Logo</h1>

      {/* Search */}
      <input
        type="search"
        name="search"
    
        placeholder="Search product..."
        onChange={handleChange}
        className="px-3 py-1 rounded text-black border w-100"
      />

      {/* Search price */}
      <input
        type="number"
        name="price"
  
        placeholder="Price..."
        onChange={handleChange}
        className="px-3 py-1 rounded text-black border "
      />

      {/* Filter */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="bg-indigo-500 px-3 py-1 rounded"
        >
          Filter 💰
        </button>

        {open && (
          <div className="absolute right-0 mt-2 bg-white text-black p-3 rounded shadow w-40">
            <select
              
              // onChange={(e) => setPrice(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="">All</option>
              <option value="200">Under 200</option>
              <option value="500">Under 500</option>
              <option value="1000">Under 1000</option>
            </select>
          </div>
        )}
      </div>

      {/* Links */}
      <div className="flex gap-4">
        <NavLink to="/dashboard/">Home</NavLink>
        <NavLink to="/dashboard/about">About</NavLink>
      </div>
    </div>
  );
};

export default Navbar;
