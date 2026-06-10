import React from "react";
import { Menu, Bell, Users, Activity, FileText } from "lucide-react";

const HomePage = () => {
  return (
    <div className="bg-[#f3f4f6] min-h-screen">

      {/* Navbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white">
        <div className="flex items-center gap-3">
          <Menu className="w-5 h-5 text-gray-700" />
          <h1 className="text-blue-600 font-semibold text-base">
            Employee Central
          </h1>
        </div>
        <Bell className="w-5 h-5 text-gray-600" />
      </div>

      <div className="p-4 space-y-5">

        {/* Header */}
        <div>
          <h2 className="text-[22px] font-semibold text-gray-800">
            Executive Overview
          </h2>
          <p className="text-gray-500 text-sm">
            Real-time workforce intelligence and management tools.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-gray-200 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2">
            Export Report
          </button>

          <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl text-sm font-medium shadow flex items-center justify-center gap-2">
            Add New Employee
          </button>
        </div>

        {/* Cards */}
        <div className="space-y-4">

          {/* Card 1 */}
          <div className="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-start">
            <div>
              <div className="bg-blue-100 p-2 rounded-lg w-fit mb-2">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-xs text-gray-500 tracking-wide">
                TOTAL EMPLOYEES
              </p>
              <h3 className="text-3xl font-bold mt-1">1,284</h3>
            </div>
            <span className="text-blue-500 text-xs mt-2">
              +12% this month
            </span>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-start">
            <div>
              <div className="bg-purple-100 p-2 rounded-lg w-fit mb-2">
                <Activity className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-xs text-gray-500 tracking-wide">
                ACTIVE TODAY
              </p>
              <h3 className="text-3xl font-bold mt-1">942</h3>
            </div>
            <span className="text-gray-400 text-xs mt-2">
              Active Sync: 1m ago
            </span>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-start">
            <div>
              <div className="bg-red-100 p-2 rounded-lg w-fit mb-2">
                <FileText className="w-4 h-4 text-red-500" />
              </div>
              <p className="text-xs text-gray-500 tracking-wide">
                PENDING LEAVES
              </p>
              <h3 className="text-3xl font-bold mt-1">18</h3>
            </div>
            <span className="text-red-500 text-xs mt-2">
              High Priority
            </span>
          </div>

        </div>

        {/* Activities */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-base font-semibold">
              Recent Employee Activities
            </h3>
            <span className="text-blue-600 text-sm">View All</span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm divide-y">

            <div className="p-4 flex justify-between text-sm">
              <div>
                <p><b>Sarah Chen</b> updated the Q4 Performance Review</p>
                <span className="text-gray-400 text-xs">
                  Product Design Team • San Francisco
                </span>
              </div>
              <span className="text-gray-400 text-xs">2h ago</span>
            </div>

            <div className="p-4 flex justify-between text-sm">
              <div>
                <p><b>Marcus Thorne</b> joined as Senior Systems Engineer</p>
                <span className="text-gray-400 text-xs">
                  Engineering • Remote (UK)
                </span>
              </div>
              <span className="text-gray-400 text-xs">4h ago</span>
            </div>

            <div className="p-4 flex justify-between text-sm">
              <div>
                <p><b>David Miller</b> requested leave</p>
                <span className="text-blue-500 text-xs">
                  Review Request
                </span>
              </div>
              <span className="text-gray-400 text-xs">6h ago</span>
            </div>

            <div className="p-4 text-sm">
              <p>5 Employees celebrating work anniversaries today</p>
              <span className="text-blue-600 text-xs">
                Send Congratulations →
              </span>
            </div>

          </div>
        </div>

        {/* Distribution */}
        <div className="bg-white p-4 rounded-2xl shadow-sm">
          <h3 className="font-semibold mb-3">Workforce Distribution</h3>

          {[
            { name: "Engineering", value: "42%" },
            { name: "Product & Design", value: "28%" },
            { name: "Marketing", value: "15%" },
            { name: "Others", value: "15%" },
          ].map((item, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span>{item.name}</span>
                <span>{item.value}</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div className="bg-blue-600 h-2 rounded-full w-[40%]"></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default HomePage;