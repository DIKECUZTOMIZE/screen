import { createContext, useEffect, useState } from "react";
import { storage } from "../utils/localStorage";

// eslint-disable-next-line react-refresh/only-export-components
export let Auth = createContext();
export let AuthContextProvider = ({ children }) => {
  const [registerAdmins, setRegisterAdmins] = useState([]);
  const [logAdmin, setLogAdmin] = useState([]);

  useEffect(() => {
    let rData = storage.get("reg admins");
    setRegisterAdmins(() => (rData ? rData : []));

    let lData = storage.get("lod admin");
    setLogAdmin(() => (lData ? lData : null));
  }, []);
  return (
    <Auth.Provider
      value={{ registerAdmins, setRegisterAdmins, setLogAdmin, logAdmin }}
    >
      {children}
    </Auth.Provider>
  );
};
