/* eslint-disable no-unused-vars */
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { paly, pause } from "../state/playerSlice";

export let usePlayer = () => {
let dispatch=  useDispatch()
  // Direct dom target kia
  let audioRef = useRef(new Audio());

  // console.log(audioRef);
  //  home ki under card ko ek ek click se , data vayjega redux ki under ,is data ko
  //  palyer hook ki under cuztom hook banane keliye  meh selector se data ko get karke  idhar  business logic banega
  let { currentPlayingSong, isPlaying } = useSelector(
    (store) => store.player,
  );

  //    or 20 bar na render hone keliye  useEffect lagana hei
  useEffect(() => {
    // console.log('ram')
    // ek bar to useEffect salega na ,or bina click ke bhi  tab tu null ayega isko
    // handle ham null ko handle kia isko bhut dhyan rkhan first time ko
    //1. redux value aya tu bahar kardega or nise wala code salega
    //2. redux value nhi  aya tu true kardega or nise wala code tak nhi pass payega
    if (!currentPlayingSong) return;

    // jab nise wala code salega tab  tag ko src , click pe milega
    // iki under url change hoga click pe
    audioRef.current.src = currentPlayingSong.url;
    audioRef.current.play();

    // console.log(currentPlayingSong.url);
    // jab url change hoga tab ek or update karedega
  }, [currentPlayingSong]);

  useEffect(() => {
    if(!currentPlayingSong)return;
    if (isPlaying) {
           audioRef.current.play();
    }else{
           audioRef.current.pause();
    }
    
  }, [currentPlayingSong, isPlaying]);


let togglePlayAndPause=()=>{
  console.log(isPlaying)
  if(isPlaying){
    dispatch(pause())
  }
  else{
    dispatch(paly())
  }
}

return {
  togglePlayAndPause
};
};

// src ka hi probel tha thik se nhi hua tha
