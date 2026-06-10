import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRoutes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ContextProvider } from "./context/contextProvider";

let queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
 <ContextProvider>
   <QueryClientProvider client={queryClient}>
    <AppRoutes />
  </QueryClientProvider>,
 </ContextProvider>
);
