import React from 'react'
import { useSearch } from '../../hooks/useSearch'
import Container from './Container'

const SearchInput = ({...props}) => {
    let{handleSearch,searchValue,searchSong}=useSearch()
  return (
    <div className='w-60'>
            <input  
            {...props}
            onChange={(e)=>handleSearch(e)}
            className='bg-gray-300  rounded text-center text-black'
             />
             {
                searchValue?  <Container  searchSong={searchSong} />:null
             }
            
    </div>
  )
}

export default SearchInput