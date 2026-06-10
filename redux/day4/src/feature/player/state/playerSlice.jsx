import { createSlice } from "@reduxjs/toolkit";

let playerSlice= createSlice({
  name: "player",
  initialState: {
    currentPlayingSong: null,
    isPlaying: false,
  },
  reducers: {
    playerNewSong: (state, action) => {
      state.currentPlayingSong = action.payload;
      state.isPlaying = true;
    },
    play: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
  },
});

export let { playerNewSong ,play,pause}=playerSlice.actions;
export default playerSlice.reducer;
