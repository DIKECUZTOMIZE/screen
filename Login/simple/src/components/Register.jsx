// Login.jsx
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { NavLink } from "react-router";
import { AuthStore } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  let { registerUser, setRegisterUser } = useContext(AuthStore);

  let formHandel = (data) => {
    console.log(data);
    let newUser = [...registerUser, data];
    setRegisterUser((prev) => [...prev, data]);
    localStorage.setItem("reg user", JSON.stringify(newUser));
    toast.success("Successfully register");
    reset()
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-6 text-center">
          Register
        </h2>

        <form onClick={handleSubmit(formHandel)} className="space-y-4">
          {/* Name Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Name
            </label>
            <input
              {...register("name", { required: "Pleas require your name" })}
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
            {errors.name && (
              <p className="text-red-700">{errors.name.massage}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Email
            </label>
            <input
              {...register("email", { required: "Pleas require your email" })}
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-red-700">{errors.email.message}</p>
            )}
          </div>
          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Password
            </label>
            <input
              {...register("password", {
                required: "Pleas require your password",
                minLength: {
                  value: 6,
                  message: "minium 6 character require",
                },
              })}
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-red-700">{errors.password.message}</p>
            )}
          </div>

          {/* Login Button */}
          <button
            type="button"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Register
          </button>

          {/* Register Link */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Don’t have an account?{" "}
              <NavLink
                to={"/auth"}
                className="text-blue-600 hover:underline font-medium"
              >
                Login
              </NavLink>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
