import { createRoot } from 'react-dom/client'
import './index.css'
import { AppRoutes } from './app/routes/AppRoutes'
import { AuthContextProvider } from './context/AuthContextProvider'
import { ToastContainer } from 'react-toastify'
import { EmploymentContextProvider } from './context/EmployeeContextProvider'

createRoot(document.getElementById('root')).render(<AuthContextProvider>
    <EmploymentContextProvider>
    <AppRoutes/>
    </EmploymentContextProvider>
    <ToastContainer/>
</AuthContextProvider>)
