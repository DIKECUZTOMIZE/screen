import React, { useContext } from "react";
import { Auth } from "../../context/AuthContextProvider";
import { Employee } from "../../context/EmployeeContextProvider";

export const useAuthContext = () => useContext(Auth);
export const useEmployeeContext=()=>useContext(Employee);
