import React from "react";
import { Outlet } from "react-router";
import Navbar from "../../features/dashboard/components/Navbar";
import BreadCrubms from "../../shared/components/BreadCrubms";

const DashboardLayout = () => {
  return (
    <div className="h-screen grid grid-cols-[260px_1fr] bg-gray-100">
      
      {/* Sidebar */}
      <div className="bg-white shadow-md border-r p-4">
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="p-3 overflow-y-auto">
        <BreadCrubms/>
        <Outlet />
      </div>

    </div>
  );
};

export default DashboardLayout;