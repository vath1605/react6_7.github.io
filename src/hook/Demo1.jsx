import React, { useState } from 'react'
import { FaMinus , FaPlus } from "react-icons/fa";

const Demo1 = () => {
    // let a = useState(0);
    // let number = a[0];
    // let setNumber = a[1];
    const [number , setNumber] = useState(0);
    const minusNumber=()=>{
        if(number>0){
            setNumber(number-1);
        }
    }
    const plusNumber=()=>{
        setNumber(number+1);
    }
  return (
    <main className='w-full h-screen grid place-items-center'>
        <section className='w-1/3 gap-10 flex justify-center items-center h-1/3'>
            <button className='btn' onClick={minusNumber} type="button"><FaMinus className='text-white' /></button>
            <article className='py-2 px-8 border rounded border-gray-400'>
                <h1 className='text-2xl'>{number}</h1>
            </article>
            <button className='btn' onClick={plusNumber} type="button"><FaPlus className='text-white' /></button>
        </section>
    </main>
  )
}

export default Demo1