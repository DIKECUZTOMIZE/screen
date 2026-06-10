import { createSlice } from "@reduxjs/toolkit";

let playerSlice = createSlice({
  name: "player",
  initialState: {
    queue: [],
    currentPlayingSong: null,
    isPlaying: false,
  },
  reducers: {
    playNewSong: (state, action) => {
      state.currentPlayingSong = action.payload;
      state.isPlaying = true;
    },
    paly: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
    prevSong: () => {},
    nextSong: () => {},
  },
});

export let { playNewSong, paly, pause } = playerSlice.actions;
export default playerSlice.reducer;
