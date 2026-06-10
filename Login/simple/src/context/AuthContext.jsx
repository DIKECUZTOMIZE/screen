import { createContext, useState } from "react";

export let AuthStore = createContext();
export let AuthContextProvider = ({ children }) => {
  let [registerUser, setRegisterUser ] = useState( (JSON.parse(localStorage.getItem("reg user"))||[]));
  let [loggedUser, setLoggedUser] = useState(null); 
  return (
    <AuthStore.Provider
      value={{ registerUser, setRegisterUser, loggedUser, setLoggedUser }}
    >
      {children}
    </AuthStore.Provider>
  );x
};
