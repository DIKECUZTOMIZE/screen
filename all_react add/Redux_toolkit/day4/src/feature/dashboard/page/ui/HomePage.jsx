import React from "react";
import { songAPI } from "../../api/songAPI";
import SongCard from "../components/SongCard";

const HomePage = () => {
  const songs = songAPI();
  

  return (
    <div className="bg-black min-h-screen p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {songs.map((elem, index) => (
          <SongCard key={index} song={elem} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
