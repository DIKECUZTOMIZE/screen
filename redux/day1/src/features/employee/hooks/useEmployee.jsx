import { useEmployeeContext } from "../../../shared/hooks/useContextData";
import { nanoid } from "nanoid";
import { storage } from "../../../utils/localStorage";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

export const useEmployee = () => {
  let {
    employeeRegister,
    setEmployeeRegister,
    setUpdateEmployeeData,
    updateEmployeeData,
  } = useEmployeeContext();

  let navigate = useNavigate();

  let handlerEmployeeRegisterForm = (data) => {
    if (updateEmployeeData) {
      const updatedData = employeeRegister.map((elem) =>
        elem.id === updateEmployeeData.id ? { ...elem, ...data } : elem,
      );

      setEmployeeRegister(updatedData);
      storage.set("emp form", updatedData);
      toast.success("Successfully added data");
      setUpdateEmployeeData(null);
      navigate("/dashboard/employee");
    } else {
      let arr = [...employeeRegister, { ...data, id: nanoid() }];

      if (!arr) {
        toast.error("Not Found employee data");
      }
      setEmployeeRegister(arr);
      storage.set("emp form", arr);
      toast.success("Successfully added data");
    }
  };

  let handleEmployeeListDelete = (id) => {
    let storeData = storage.get("emp form");
    let deleteFilter = storeData.filter((elem) => elem.id !== id);
    // storage.remove("emp form", deleteFilter);
    storage.set("emp form", deleteFilter);
    setEmployeeRegister(deleteFilter);
  };

  let handleEmployeeListEdit = (id) => {
    let storeData = storage.get("emp form");
    let editData = storeData.find((elem) => elem.id === id);
    setUpdateEmployeeData(editData);
    storage.set("update", editData);
    navigate("/dashboard/registration");
  };

  return {
    setEmployeeRegister,
    employeeRegister,
    handlerEmployeeRegisterForm,
    handleEmployeeListDelete,
    handleEmployeeListEdit,
  };
};
