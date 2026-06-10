import { createContext, useEffect, useState } from "react";
import { storage } from "../utils/localStorage";

// eslint-disable-next-line react-refresh/only-export-components
export let Auth = createContext();
export let AuthContextProvider = ({ children }) => {
  const [registerAdmins, setRegisterAdmins] = useState([]);
  const [loginAdmin, setLoginAdmin] = useState([]);
    // console.log(registerAdmins)

  useEffect(() => {
    let rData = storage.get("reg admins");
    setRegisterAdmins(()=>rData?rData:[]);
    //  console.log(rData)

    let lData = storage.get("log admin");
    setLoginAdmin(lData);
    // console.log(lData);
  }, []);

  return (
    <Auth.Provider
      value={{ registerAdmins, setRegisterAdmins, setLoginAdmin, loginAdmin }}
    >
      {children}
    </Auth.Provider>
  );
};
