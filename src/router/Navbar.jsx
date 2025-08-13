import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='w-full h-auto flex justify-center'>
      <ul className='w-1/2 h-[6vh] flex items-center justify-evenly bg-gray-300 rounded-full'>
        <li>
          <Link to='/'>Home</Link>
        </li>
        <li>
          <Link to='about'>About</Link>
        </li>
        <li>
          <Link to='service'>Service</Link>
        </li>
        <li>
          <Link to='contact'>Contact</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar