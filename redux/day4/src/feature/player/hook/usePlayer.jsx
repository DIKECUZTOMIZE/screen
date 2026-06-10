/* eslint-disable no-unused-vars */
import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

export const usePlayer = () => {
  let audioRef = useRef(new Audio());

  let {currentPlayingSong,isPlaying} = useSelector((store) => store.player);
  useEffect(()=>{},[])
};
