import React from "react";

export default function Statistics() {
  return (
    <div className="ml-64 min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Statistics</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-5 rounded-2xl shadow-lg">
          <h2>Revenue</h2>
          <p className="text-3xl font-bold mt-2">$25,000</p>
        </div>
        <div className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white p-5 rounded-2xl shadow-lg">
          <h2>Visitors</h2>
          <p className="text-3xl font-bold mt-2">8,500</p>
        </div>
        <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white p-5 rounded-2xl shadow-lg">
          <h2>Conversions</h2>
          <p className="text-3xl font-bold mt-2">1,200</p>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Analytics Overview</h2>
        <div className="h-64 flex items-center justify-center text-gray-400">
          📊 Chart Coming Soon
        </div>
      </div>
    </div>
  );
}
