import React from 'react'
import { usePlayer } from '../../hook/usePlayer'
 
const player = () => {

  let data =usePlayer()
  console.log(data)
  return (
    <div>
        <h1 className='text-4xl'> This is the music player </h1>
    </div>
  ) 
}

export default player