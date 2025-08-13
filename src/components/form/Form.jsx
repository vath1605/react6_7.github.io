import React, { useContext } from 'react'
import Button from '../btn/Button'
import { myContext } from '../../hook/Demo4'

const Form = () => {
    const click = useContext(myContext);

  return (
    <article className='w-1/4 h-1/3 bg-gray-100 flex flex-col justify-center items-center rounded-3xl'>
        <Button type='button' handleClick={click}>Click</Button>
    </article>
  )
}

export default Form