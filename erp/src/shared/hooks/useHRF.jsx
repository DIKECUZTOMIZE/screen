import { useForm } from "react-hook-form";

export const useHRF = () => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  return {
    register,handleSubmit,errors,reset
  };
};
