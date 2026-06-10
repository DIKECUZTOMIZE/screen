import React from "react";
import { useAuthContext } from "../../../shared/hooks/useContextData";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { storage } from "../../../utils/localStorage";
import { nanoid } from "nanoid";

const useAuth = () => {
  let { setLoginAdmin, registerAdmins, setRegisterAdmins } =
    useAuthContext();
      
  let navigate = useNavigate();
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  const handelLoginFormSubmit = (data) => {
 
    let admin = registerAdmins.find((elem) => elem.email === data.email && elem.password === data.password);

    console.log(admin)
    if (!admin) {
     return toast.error("Not found data");
    }

      setLoginAdmin(admin)
      storage.set('log admin',admin)
      toast.success("Successfully logged"),
      reset()
  };

  let handelRegisterFormSubmit = (data) => {
 console.log(data)
    let newData = [...registerAdmins, { ...data, id: nanoid() }];
    console.log(newData);
    setRegisterAdmins(newData);
    storage.set("reg admins", newData);
  };

  return {
    setLoginAdmin,
    navigate,
    register,
    handleSubmit,
    errors,
    handelLoginFormSubmit,
    handelRegisterFormSubmit,
    nanoid,
  };
};

export default useAuth;
