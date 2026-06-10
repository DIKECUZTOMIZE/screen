 import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const linkStyle =
    "px-4 py-2 rounded-md text-sm font-medium transition-all";

  const activeStyle = "bg-blue-600 text-white";
  const inactiveStyle = "text-gray-700 hover:bg-gray-200";

  return (
    <div className="h-full bg-white border-r shadow-sm flex flex-col justify-between p-5">
      
      {/* TOP SECTION */}
      <div>
        <h1 className="text-xl font-bold mb-6">LOGO</h1>

        <div className="flex flex-col gap-2">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : inactiveStyle}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/dashboard/employee"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : inactiveStyle}`
            }
          >
            Employee
          </NavLink>

          <NavLink
            to="/dashboard/registration"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : inactiveStyle}`
            }
          >
            Register Form
          </NavLink>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition">
        Logout
      </button>
    </div>
  );
};

export default Navbar;