import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <main className='w-full h-screen flex flex-col justify-between pt-5 items-center'>
        <Navbar />
        <Outlet />
        <Footer />
    </main>
  )
}

export default Layout