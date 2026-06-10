import React from "react";

export default function Customers() {
  return (
    <div className="ml-64 min-h-screen bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Customers</h1>

      {/* Table Card */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600">
              <th className="py-2">ID</th>
              <th className="py-2">Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">1</td>
              <td className="py-3">John Doe</td>
              <td className="py-3">john@example.com</td>
              <td className="py-3 text-green-600 font-semibold">Active</td>
            </tr>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">2</td>
              <td className="py-3">Jane Smith</td>
              <td className="py-3">jane@example.com</td>
              <td className="py-3 text-yellow-500 font-semibold">Pending</td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="py-3">3</td>
              <td className="py-3">Mike Ross</td>
              <td className="py-3">mike@example.com</td>
              <td className="py-3 text-red-500 font-semibold">Blocked</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
