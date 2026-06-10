import { createContext, useEffect, useState } from "react";
import { storage } from "../utils/localStorage";

// eslint-disable-next-line react-refresh/only-export-components
export let Employee = createContext();

export let EmploymentContextProvider = ({ children }) => {
  const [employeeRegister, setEmployeeRegister] = useState([]);
  const [updateEmployeeData, setUpdateEmployeeData] = useState(null);
  useEffect(() => {
    let data = storage.get("emp form");
    setEmployeeRegister(() => (data ? data : []));
    let uData = storage.get("update");
    setUpdateEmployeeData(() => (uData ? uData : []));
  }, []);
  return (
    <Employee.Provider
      value={{
        employeeRegister,
        setEmployeeRegister,
        updateEmployeeData,
        setUpdateEmployeeData,
      }}
    >
      {children}
    </Employee.Provider>
  );
};
