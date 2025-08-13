import React, { useEffect, useState } from 'react'
const Demo2 = () => { 
    
    const [random,setRandom] = useState(0);
    const rand =()=>{
        let num = Math.floor(Math.random()*100);
        setRandom(val=>num);
    }
    useEffect(()=>{
        console.log('Fetching API...');
    },[]);

  return (
    <main className='w-full h-screen flex flex-col gap-10 justify-center items-center'>
        <h1 className='py-2 rounded px-6 border text-4xl'>{random}</h1>
        <button onClick={rand} className='btn text-white' type="button">Random</button>
    </main>
  )
}
export default Demo2