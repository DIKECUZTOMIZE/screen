import React from "react";

export const Input = ({ label, register, name, rules, error, ...props }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2 ml-1">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          @
        </div>
        <input
          {...register(name, rules)}
          {...props}
          className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl bg-gray-50/50 backdrop-blur-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-sm"
        />
        {error?.message && (
          <p className="text-red-600 text-xs mt-1">{error.message}</p>
        )}
      </div>
    </div>
  );
};
