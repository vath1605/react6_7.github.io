import React from 'react'

let arr = [
    'Home',
    'About',
    'Service',
    'Contact',
    'Location'
];

const Nav = () => {
  return (
    <nav className='w-4/5 rounded-full h-full flex bg-blue-500'>
        <section className='w-[30%] flex items-center ps-10 text-white font-bold uppercase text-2xl h-full'>
            etec center
        </section>
        <section className='w-[70%] flex justify-end h-full'>
            <ul className='w-1/2 h-full flex items-center justify-evenly text-white font-semibold'>
                {
                    arr.map((val,index)=>(
                    <li key={index}><a href="#">{val}</a></li>
                    ))
                }
            </ul>
        </section>
    </nav>
  )
}

export default Nav