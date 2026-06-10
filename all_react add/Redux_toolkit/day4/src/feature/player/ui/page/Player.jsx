import React from "react";
import { usePlayer } from "../../hook/usePlayer";

const Player = () => {
  const { togglePlayAndPause } = usePlayer();

  return (
    <div className=" flex items-center justify-center">
      <button
        onClick={()=>togglePlayAndPause()}
        className="bg-green-500 hover:bg-green-400 text-black text-3xl w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition duration-300 hover:scale-110"
      >
        ▶
      </button>
    </div>
  );
};

export default Player;