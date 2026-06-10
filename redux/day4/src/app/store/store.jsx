import { configureStore } from "@reduxjs/toolkit";
import playerReducer from "../../feature/player/state/playerSlice";
export let store = configureStore({
  reducer: { 
    player:playerReducer,
   },
});
