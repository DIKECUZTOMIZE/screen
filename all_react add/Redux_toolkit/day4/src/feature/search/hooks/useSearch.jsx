/* eslint-disable no-unused-vars */
import { useRef, useState } from "react";
import { songAPI } from "../../dashboard/api/songAPI";

export const useSearch = () => {
  const [searchValue, setSearchValue] = useState(null);
  const [searchSong, setSearchSong] = useState([]);
  const songs = songAPI();

  let timer;

  let handleSearch = (e) => {
    let value = e.target.value;

      clearTimeout(timer) 
  
    timer = setTimeout(() => {
      setSearchValue(value);

      console.log("search rendering");

      let searchFilter = songs.filter((elem) =>
        elem.title.toLowerCase().startsWith(value.toLowerCase()),
      );
      setSearchSong(searchFilter);
    }, 500);
  };

 

  
  return {
    handleSearch,
    searchValue,
    searchSong,
  };
};

// debondching
// unNeccesary rendering ko nhi slna sahiye  function call rok na
