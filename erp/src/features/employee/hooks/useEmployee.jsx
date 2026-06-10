import React from "react";
import { useEmployeeContext } from "../../../shared/hooks/useContextData";
import { nanoid } from "nanoid";
import { storage } from "../../../utils/localStorage";

const useEmployee = () => {
  let { registerEmployee, setRegisterEmployee } = useEmployeeContext();
  let handleRegisterEmployeeForm = (data) => {
    let newData = [...registerEmployee, { ...data, id: nanoid() }];
    setRegisterEmployee(newData);
    storage.set("employee", newData);
  };
  return {
    handleRegisterEmployeeForm,registerEmployee,setRegisterEmployee
  };
};

export default useEmployee;
