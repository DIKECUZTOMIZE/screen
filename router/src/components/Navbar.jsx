 import { useState } from "react";
import { NavLink } from "react-router-dom";

const SidebarMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <ul className="space-y-2">
      
      {/* Parent Menu */}
      <li>
        <div
          onClick={() => setOpen(!open)}
          className="hover:bg-gray-700 p-2 rounded cursor-pointer flex justify-between items-center"
        >
          Forms
          <span>{open ? "▲" : "▼"}</span>
        </div>

        {/* Dropdown */}
        {open && (
          <ul className="ml-4 mt-2 space-y-1">
            <li>
              <NavLink
                to="/dashboard/form/register"
                className="block p-2 rounded hover:bg-gray-600"
              >
                Register Form
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/dashboard/form/login"
                className="block p-2 rounded hover:bg-gray-600"
              >
                Login Form
              </NavLink>
            </li>
          </ul>
        )}
      </li>
    </ul>
  );
};

export default SidebarMenu;