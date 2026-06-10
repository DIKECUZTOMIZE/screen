import { createContext, useEffect, useState } from "react";
import { storage } from "../utils/localStorage";

// eslint-disable-next-line react-refresh/only-export-components
export let Employee = createContext();

export let EmployeeContextProvider = ({ children }) => {
  const [registerEmployee, setRegisterEmployee] = useState([]);

  useEffect(() => {
    let data = storage.get("employee");
    setRegisterEmployee(() => (data ? data : []));
  }, []);
  return (
    <Employee.Provider value={{ registerEmployee, setRegisterEmployee }}>
      {children}
    </Employee.Provider>
  );
};
