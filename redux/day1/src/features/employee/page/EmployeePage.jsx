import React from "react";
import { useEmployee } from "../hooks/useEmployee";

const EmployeePage = () => {
  let { employeeRegister, handleEmployeeListDelete, handleEmployeeListEdit } =
    useEmployee();

  return (
    <div className="space-y-6">
      {/* 🔷 HEADER */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <h1 className="text-2xl font-semibold">Employees</h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
          + Add Employee
        </button>
      </div>

      {/* 🔷 SEARCH + FILTER */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <input
          type="text"
          placeholder="Search employees..."
          className="border px-3 py-2 rounded-md w-1/3 outline-none"
        />

        <select className="border px-3 py-2 rounded-md">
          <option>All Roles</option>
          <option>Developer</option>
          <option>Designer</option>
          <option>Manager</option>
        </select>
      </div>

      {/* 🔷 EMPLOYEE TABLE */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-sm border-b">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employeeRegister.map((elem) => {
              // console.log(elem
              return (
                <tr
                  key={elem.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 font-medium">
                    {elem.firstName} <span>{elem.lastName}</span>
                  </td>
                  <td>{elem.email}</td>
                  <td>{elem.department}</td>
                  <td>
                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded-md text-sm">
                      Active
                    </span>
                  </td>
                  <td className="space-x-2">
                    <button
                      onClick={() => handleEmployeeListEdit(elem.id)}
                      className="text-blue-600 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleEmployeeListDelete(elem.id)}
                      className="text-red-600 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeePage;
