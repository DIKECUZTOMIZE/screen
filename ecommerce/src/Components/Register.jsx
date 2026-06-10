import React from "react";
import { useNavigate } from "react-router";

const Register = () => {
  let navigate = useNavigate();
  return (
    <div className="h-700 w-full bg-red ">
      <h1 className="text-white">Register Page</h1>
      <p>
        Don't have account{" "}
        <span className="text-blue-900" onClick={() => navigate("/auth/")}>
          login
        </span>
      </p>
    </div>
  );
};

export default Register;
