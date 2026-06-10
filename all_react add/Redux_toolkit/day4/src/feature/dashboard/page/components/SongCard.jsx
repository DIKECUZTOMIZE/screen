import React from "react";
import { playNewSong } from "../../../player/state/playerSlice";
import { useDashboard } from "../../hook/useDashboard";

const SongCard = ({ song }) => {
 let dispatch= useDashboard()
  return (
    <div className="w-full bg-[#181818] p-4 rounded-xl hover:bg-[#282828] transition duration-300 group cursor-pointer hover:scale-105">
      {/* Thumbnail */}
      <div className="relative mb-4">
        <img
          src={song.thumbnail}
          alt={song.title}
          className="w-full h-40 object-cover rounded-lg"
        />

        {/* Play Button */}
        <button
          onClick={() => dispatch(playNewSong(song))}
          className="absolute bottom-3 right-3 bg-green-500 p-3 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-300 shadow-lg"
        >
          ▶
        </button>
      </div>

      {/* Song Info */}
      <div className="flex flex-col gap-1">
        <h2 className="text-white font-semibold text-base">{song.title}</h2>

        <p className="text-gray-400 text-sm">{song.artist}</p>

        <p className="text-gray-500 text-xs">
          {song.album} • {song.year}
        </p>
      </div>
    </div>
  );
};

export default SongCard;
