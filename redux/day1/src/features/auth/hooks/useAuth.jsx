import React from "react";
import { useAuthContext } from "../../../shared/hooks/useContextData";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router";
import { storage } from "../../../utils/localStorage";
import { toast } from "react-toastify";

export const useAuth = () => {
  let { registerAdmins, setRegisterAdmins, setLogAdmin } =
    useAuthContext();
  let navigate = useNavigate();

  let handleLoginAdminForm = (data) => {
    let arr = registerAdmins.find(
      (elem) => elem.email === data.email && elem.password === data.password,
    );

    if (!arr) {
      return toast.error("Not Found admin");
    }

    setLogAdmin(arr);
    toast.success("Successfully lodged");
    storage.set("lod admin", arr);

  };

  let handleRegisterAdminsForm = (data) => {
    console.log(data);
    let arr = [...registerAdmins, { ...data, id: nanoid() }];
    setRegisterAdmins(arr);
    storage.set("reg admins", arr);
  };
  return {
    handleRegisterAdminsForm,
    navigate,
    handleLoginAdminForm,
  };
};
