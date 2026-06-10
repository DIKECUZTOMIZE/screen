import React from "react";
import {
  User,
  Mail,
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
} from "lucide-react";
import { useHRF } from "../../../shared/hooks/useHRF";
import useEmployee from "../hooks/useEmployee";

const Registration = () => {
 let {handleRegisterEmployeeForm}=useEmployee()
  let { register, handleSubmit,errors,reset } = useHRF();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-gray-100 space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Employee Registration
          </h2>
          <p className="text-gray-500 text-sm">
            Add a new employee to your organization
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handleRegisterEmployeeForm)}
          className="space-y-6"
        >
          {/* ================= Personal Details ================= */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Personal Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Full Name
                </label>
                <div className="flex items-center bg-gray-50 border rounded-xl px-3 py-2">
                  <User className="w-4 h-4 text-gray-400 mr-2" />
                  <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Email Address
                </label>
                <div className="flex items-center bg-gray-50 border rounded-xl px-3 py-2">
                  <Mail className="w-4 h-4 text-gray-400 mr-2" />
                  <input
                    {...register("email", { required: "Email is required" })}
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Address
                </label>
                <textarea
                  {...register("address", { required: "Address is required" })}
                  rows={3}
                  placeholder="Enter full address..."
                  className="w-full bg-gray-50 border rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          {/* ================= Employee Details ================= */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Employee Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Position */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Job Position
                </label>
                <div className="flex items-center bg-gray-50 border rounded-xl px-3 py-2">
                  <Briefcase className="w-4 h-4 text-gray-400 mr-2" />
                  <input
                    {...register("position", {
                      required: "Position is required",
                    })}
                    type="text"
                    placeholder="Job Position"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                </div>
              </div>

              {/* Department */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Department
                </label>
                <div className="flex items-center bg-gray-50 border rounded-xl px-3 py-2">
                  <Building2 className="w-4 h-4 text-gray-400 mr-2" />
                  <select
                    {...register("department", {
                      required: "Department is required",
                    })}
                    className="w-full bg-transparent outline-none text-sm"
                  >
                    <option value="">Select Department</option>
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>HR</option>
                    <option>Marketing</option>
                  </select>
                </div>
              </div>

              {/* Salary */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Salary
                </label>
                <div className="flex items-center bg-gray-50 border rounded-xl px-3 py-2">
                  <DollarSign className="w-4 h-4 text-gray-400 mr-2" />
                  <input
                    {...register("salary", { required: "Salary is required" })}
                    type="number"
                    placeholder="Salary"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Joining Date
                </label>
                <div className="flex items-center bg-gray-50 border rounded-xl px-3 py-2">
                  <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                  <input
                    {...register("joiningDate", {
                      required: "Date is required",
                    })}
                    type="date"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl text-sm font-medium"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium"
            >
              Register Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
