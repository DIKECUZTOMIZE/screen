import React from "react";

export default function Cards({ item }) {
  console.log(item)
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full h-40 object-cover rounded"
      />

      <h2 className="text-lg font-semibold mt-2">
        {item.title}
      </h2>

      <p className="text-gray-500 text-sm">
        ₹{item.price}
      </p>
    </div>
  );
}