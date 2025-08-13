import React, { useEffect, useRef, useState } from 'react'

const Demo3 = () => {
let nameRef = useRef(20);
let [random,setRandom] = useState(0);
useEffect(()=>{
    console.log(nameRef.current);
},[])

  return (
    <main className='w-full h-screen flex justify-center items-center gap-10'>
        <div>
            <h1 className='text-4xl m-8'>{nameRef.current}</h1>
        <button className='btn' type="button" onClick={()=>{
            nameRef.current = Math.floor(Math.random()*100);
            console.log(nameRef.current);
            
        }}>useRef</button>
        </div>
        <div>
            <h1 className='text-4xl m-8'>{random}</h1>
            <button className='btn' onClick={()=>{
                let rand = Math.floor(Math.random()*100);
                setRandom(val=>rand);
            }} type="button">useState</button>
        </div>
    </main>
  )
}

export default Demo3