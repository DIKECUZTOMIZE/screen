import React from "react";
import { useForm } from "react-hook-form";

const useRHF = () => {
  let {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
      mod: "onChange",}
  );

  return {
    register,
    handleSubmit,
    errors,
    reset,
  };
};

export default useRHF;
