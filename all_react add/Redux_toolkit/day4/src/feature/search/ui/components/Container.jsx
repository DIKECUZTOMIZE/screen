import React from "react";

const Container = ({ searchSong }) => {
  return (
    <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#181818] text-white rounded-xl shadow-2xl z-50 p-3">
      
      {/* Header */}
      <h2 className="text-sm text-gray-400 mb-3 px-2">
        Search Results
      </h2>

      {/* List */}
      <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
        {searchSong.length > 0 ? (
          searchSong.map((elem) => (
            <div
              key={elem.url}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-[#282828] cursor-pointer transition"
            >
              {/* Thumbnail */}
              <img
                src={elem.thumbnail}
                alt={elem.title}
                className="w-12 h-12 object-cover rounded"
              />

              {/* Info */}
              <div className="flex flex-col">
                <span className="text-sm font-medium">
                  {elem.title}
                </span>
                <span className="text-xs text-gray-400">
                  {elem.artist}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 py-4">
            No results found
          </p>
        )}
      </div>
    </div>
  );
};

export default Container;