import React from 'react'
import Nav from './Nav'

const Header = () => {
  return (
    <header className='w-full h-[7vh] sticky top-3 mt-3 flex items-center justify-center'>
        <Nav />
    </header>   
  )
}

export default Header