import React from "react";
import { Search, Filter, Pencil, Trash2, Plus } from "lucide-react";

const Employee = () => {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Employees
          </h2>
          <p className="text-gray-500 text-sm">
            Manage your workforce efficiently
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm shadow transition">
          <Plus size={16} />
          Add Employee
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3">
        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow w-full">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search employee..."
            className="w-full outline-none text-sm"
          />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow text-sm hover:bg-gray-50 transition">
          <Filter size={16} />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        {/* Table Head */}
        <div className="grid grid-cols-5 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <span>Name</span>
          <span>Position</span>
          <span>Department</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        {/* Table Body */}
        <div className="divide-y">

          {[
            {
              name: "Sarah Chen",
              role: "Product Designer",
              dept: "Product",
              status: "Active",
            },
            {
              name: "Marcus Thorne",
              role: "Software Engineer",
              dept: "Engineering",
              status: "Active",
            },
            {
              name: "David Miller",
              role: "HR Manager",
              dept: "HR",
              status: "On Leave",
            },
          ].map((emp, i) => (
            <div
              key={i}
              className="grid grid-cols-5 items-center px-4 py-4 hover:bg-gray-50 transition"
            >
              {/* Name with Avatar */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                  {emp.name.charAt(0)}
                </div>
                <span className="font-medium text-gray-800">
                  {emp.name}
                </span>
              </div>

              <span className="text-gray-600 text-sm">{emp.role}</span>
              <span className="text-gray-600 text-sm">{emp.dept}</span>

              {/* Status */}
              <span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    emp.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {emp.status}
                </span>
              </span>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg hover:bg-blue-50 text-blue-600">
                  <Pencil size={16} />
                </button>
                <button className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Employee;