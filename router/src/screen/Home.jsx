 import React from "react";

export default function Home() {
  return (
    <div className="ml-64 min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <div className="bg-white px-4 py-2 rounded-xl shadow text-indigo-600 font-semibold">
          Welcome User 👋
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-5 rounded-2xl shadow-lg">
          <h2>Total Sales</h2>
          <p className="text-3xl font-bold mt-2">$12,500</p>
        </div>
        <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white p-5 rounded-2xl shadow-lg">
          <h2>Orders</h2>
          <p className="text-3xl font-bold mt-2">320</p>
        </div>
        <div className="bg-gradient-to-r from-pink-400 to-rose-500 text-white p-5 rounded-2xl shadow-lg">
          <h2>Customers</h2>
          <p className="text-3xl font-bold mt-2">1,200</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Recent Orders</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="py-2">Order ID</th>
              <th className="py-2">Customer</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">#001</td>
              <td className="py-3">John Doe</td>
              <td className="py-3">$120</td>
              <td className="py-3 text-green-600 font-semibold">Completed</td>
            </tr>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">#002</td>
              <td className="py-3">Jane Smith</td>
              <td className="py-3">$90</td>
              <td className="py-3 text-yellow-500 font-semibold">Pending</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="py-3">#003</td>
              <td className="py-3">Mike Ross</td>
              <td className="py-3">$150</td>
              <td className="py-3 text-red-500 font-semibold">Cancelled</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
