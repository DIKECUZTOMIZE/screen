import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./app/routes/AppRoutes.jsx";
import { AuthContextProvider } from "./context/AuthContextProvider.jsx";
import { ToastContainer } from "react-toastify";
import { EmployeeContextProvider } from "./context/employeeContext.jsx";

createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
    <EmployeeContextProvider>
      <AppRoutes />
    </EmployeeContextProvider>
    <ToastContainer />
  </AuthContextProvider>,
);
