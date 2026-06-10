import React from 'react'

const Navbar = () => {
  return (
    <div className='p-5 bg-gray-900 flex justify-between text-white'>
        <h1>Spotify</h1>
        <div className='flex gap-10 '>
            <h1>Home Icon</h1>
            <h1>Search Bar</h1>
        </div>
        <button>login</button>

    </div>
  )
}

export default Navbar