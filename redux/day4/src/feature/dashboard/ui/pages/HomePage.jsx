import React from "react";
import { allSong } from "../../api/songAPI";
import SongCard from "../components/SongCard";
 
const HomePage = () => {
  const songs = allSong();

  return (
    <div className="bg-black min-h-screen p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {songs.map((elem) => (
          <SongCard key={elem.url} song={elem} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
