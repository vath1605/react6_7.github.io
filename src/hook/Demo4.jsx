import React, { createContext } from 'react'
import Form from '../components/form/Form'
import { useToggle } from './useToggle';

export const myContext = createContext(null);
const Demo4 = () => {
    const [visible,btn] = useToggle(false);
  return (
    <myContext.Provider value={btn}>
        <main className='w-full h-screen flex flex-col items-center justify-center'>
        <Form />
        {
            (visible) ? (
                <h1 className='font-bold text-2xl '>Hello World</h1>
            ):null
        }
        </main>
    </myContext.Provider>
  )
}
export default Demo4