import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './routes/AppRouter'
import { AuthContextProvider } from './context/AuthContext'
import { ToastContainer } from 'react-toastify'
 

createRoot(document.getElementById('root')).render(

<AuthContextProvider>
<AppRouter/>
<ToastContainer/>
</AuthContextProvider>
)
