import { NavLink } from "react-router";

// Navbar.jsx
export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="font-bold text-xl text-gray-800">Logo</div>

        {/* Links */}
        <ul className="flex space-x-8">
          <li>
            <NavLink
              to={"/"}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"about"}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"contact"}
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to={"/auth"}
              className="text-white bg-blue-600 px-4 py-1
              rounded-md hover:bg-blue-700 transition-colors"
            >
              Sign Up
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
