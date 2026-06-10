 import React from "react";
import { Outlet } from "react-router";
import Navbar from "../../features/dashboard/components/Navbar";
import BarCrumbs from "../../shared/components/Barcrumbs";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      {/* LEFT SIDEBAR */}
      <div className="w-64">
        <Navbar />
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 bg-gray-100 p-6 overflow-auto">
        <BarCrumbs/>
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
