import React from "react";

const Input = ({ label, name, register, rules, error, reset, ...props }) => {
  return (
    <div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
        <input
          {...register(name, rules)}
          {...props}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {error?.message && <p className="text-red-700">{error.message}</p>}
      </div>
    </div>
  );
};

export default Input;
