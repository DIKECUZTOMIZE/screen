import React, { useEffect } from "react";
import useRHF from "../../../shared/hooks/useRHF";
import { useEmployee } from "../hooks/useEmployee";
import { useEmployeeContext } from "../../../shared/hooks/useContextData";

const RegistrationPage = () => {
  const { register, handleSubmit, errors ,reset} = useRHF(); // ✅ call hook

  // https://chatgpt.com/s/t_69de1385b2f881918be2faa07e32e8c3
  const { handlerEmployeeRegisterForm } = useEmployee();
    const { updateEmployeeData } = useEmployeeContext();
    
  useEffect(() => {
    if (updateEmployeeData) {
      reset(updateEmployeeData);
    }
  }, [reset, updateEmployeeData]);
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* 🔷 HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">Register Employee</h1>
        <p className="text-gray-500 mt-1">
          Initialize a new professional profile within the central directory.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(handlerEmployeeRegisterForm)}
        className="space-y-6"
      >
        {/* 🔷 PERSONAL INFO */}
        <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">Personal Information</h2>
            <span className="text-sm text-gray-400">STEP 01/03</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                {...register("firstName", { required: "First name required" })}
                className="input"
                placeholder="First Name"
              />
              {errors?.firstName && (
                <p className="text-red-500 text-sm">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <input
                {...register("lastName", { required: "Last name required" })}
                className="input"
                placeholder="Last Name"
              />
              {errors?.lastName && (
                <p className="text-red-500 text-sm">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Upload */}
          <div className="border-2 border-dashed rounded-lg p-6 text-center text-gray-400">
            📷 Upload Photo
            <p className="text-xs">JPG, PNG up to 5MB</p>
          </div>

          <div>
            <input
              {...register("email", {
                required: "Email required",
              })}
              className="input"
              placeholder="Email Address"
            />
            {errors?.email && (
              <p className="text-red-500 text-sm">
                {errors.email.message}
              </p>
            )}
          </div>

          <input
            {...register("phone")}
            className="input"
            placeholder="Phone Number"
          />

          <input
            {...register("address")}
            className="input"
            placeholder="Residential Address"
          />
        </div>

        {/* 🔷 EMPLOYMENT */}
        <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">Employment & Role</h2>
            <span className="text-sm text-gray-400">STEP 02/03</span>
          </div>

          <input
            {...register("position")}
            className="input"
            placeholder="Position Title"
          />

          <input
            {...register("department")}
            className="input"
            placeholder="Department"
          />

          <input
            {...register("hireDate")}
            className="input"
            type="date"
          />

          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Annual Compensation</p>
            <input
              {...register("salary")}
              className="input mt-2"
              placeholder="$ 0.00"
            />
          </div>
        </div>

        {/* 🔷 EMERGENCY */}
        <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold">Emergency Protocol</h2>
            <span className="text-sm text-gray-400">STEP 03/03</span>
          </div>

          <input
            {...register("emergencyName")}
            className="input"
            placeholder="Primary Contact Name"
          />

          <input
            {...register("relationship")}
            className="input"
            placeholder="Relationship"
          />

          <input
            {...register("emergencyPhone")}
            className="input"
            placeholder="Emergency Phone"
          />

          <input
            {...register("notes")}
            className="input"
            placeholder="Medical Notes"
          />
        </div>

        {/* 🔷 ACTION BUTTONS (INSIDE FORM) */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="text-gray-500"
          >
            Cancel Entry
          </button>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-700"
          >
            Save Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationPage;