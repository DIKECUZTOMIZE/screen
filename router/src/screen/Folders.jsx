import React from "react";
import { Outlet } from "react-router";

export default function Folders() {
  return (
    <div className="ml-64 min-h-screen bg-linear-to-br from-cyan-100 via-sky-100 to-blue-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Folders</h1>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-600">
          + New Folder
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[
          { name: "Documents", files: 12 },
          { name: "Images", files: 30 },
          { name: "Projects", files: 8 },
          { name: "Downloads", files: 20 },
        ].map((folder, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer"
          >
            <div className="text-4xl mb-3">📁</div>
            <h2 className="text-lg font-semibold text-gray-800">
              {folder.name}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {folder.files} files
            </p>
          </div>
        ))}
      </div>
      <Outlet/>
    </div>
    
  );
}
