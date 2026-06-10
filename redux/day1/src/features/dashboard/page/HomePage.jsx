import React from "react";

const HomePage = () => {
  return (
    <div className="space-y-6">

      {/* 🔷 TOP HEADER */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <h1 className="text-2xl font-semibold">Dashboard</h1>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="border px-3 py-2 rounded-md outline-none"
          />
          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
        </div>
      </div>

      {/* 🔷 STATS CARDS */}
      <div className="grid grid-cols-3 gap-6">
        
        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500">Total Employees</p>
          <h2 className="text-3xl font-bold mt-2">120</h2>
          <span className="text-green-500 text-sm">+12% this month</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500">Active Projects</p>
          <h2 className="text-3xl font-bold mt-2">8</h2>
          <span className="text-blue-500 text-sm">Running smoothly</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
          <p className="text-sm text-gray-500">Pending Tasks</p>
          <h2 className="text-3xl font-bold mt-2">23</h2>
          <span className="text-red-500 text-sm">Needs attention</span>
        </div>

      </div>

      {/* 🔷 TABLE SECTION */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recent Employees</h2>
          <button className="text-sm text-blue-600 hover:underline">
            View All
          </button>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-sm border-b">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b hover:bg-gray-50 transition">
              <td className="py-3 font-medium">John Doe</td>
              <td>john@example.com</td>
              <td>Developer</td>
              <td>
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-md text-sm">
                  Active
                </span>
              </td>
            </tr>

            <tr className="border-b hover:bg-gray-50 transition">
              <td className="py-3 font-medium">Jane Smith</td>
              <td>jane@example.com</td>
              <td>Designer</td>
              <td>
                <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded-md text-sm">
                  Pending
                </span>
              </td>
            </tr>

            <tr className="hover:bg-gray-50 transition">
              <td className="py-3 font-medium">Alex Roy</td>
              <td>alex@example.com</td>
              <td>Manager</td>
              <td>
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded-md text-sm">
                  Inactive
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default HomePage;