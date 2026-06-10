import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="grid grid-cols-[1fr_4fr] h-screen">
      {/* Sidebar */}
      <div className="bg-gray-900 text-white">
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="overflow-y-auto bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;