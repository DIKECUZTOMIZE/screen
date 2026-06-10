import React from "react";
import { NavLink } from "react-router";
import { Home, Users, UserPlus, LogOut } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex flex-col h-full justify-between">
      
      {/* Top Logo */}
      <div>
        <h1 className="text-xl font-bold text-blue-600 mb-8">
          Employee Central
        </h1>

        {/* Menu */}
        <div className="flex flex-col gap-2">
          
          <NavLink

            to="/dashboard" end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`
              
            }
          >
            <Home size={18} />
            Home
          </NavLink>

          <NavLink
            to="/dashboard/employee"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <Users size={18} />
            Employee
          </NavLink>

          <NavLink
            to="/dashboard/registration"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <UserPlus size={18} />
            Registration
          </NavLink>

        </div>
      </div>

      {/* Bottom Logout */}
      <button className="flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium">
        <LogOut size={18} />
        Logout
      </button>
    </div>
  );
};

export default Navbar;