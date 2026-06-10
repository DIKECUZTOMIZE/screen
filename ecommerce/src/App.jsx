 import React from 'react'
import Navbar from './Components/Navbar'
import AppRouter from './Routes/AppRouter'
 
 const App = () => {
   return (
     <div className='h-full w-full bg-black'>
      <Navbar/>
      <AppRouter/>
     </div>
   )
 }
 
 export default App