import React from 'react'

const Card = (props) => {
    const {fname,fullname,pf,title,hire,id} = props;
    const showId =()=>{
        hire(id)
    }
  return (
    <article className='w-[22%] py-10 rounded-2xl h-[50%] bg-gray-100'>
        <section className='w-full gap-2 flex flex-col items-center h-auto'>
            <h1 className='font-bold'>{fname}'s Information</h1> 
            <img className='w-30 object-cover rounded-full border-2 p-[1px] h-30' src={pf} alt="" />
        </section>
        <section className='w-full h-auto'>
            <h1 className='text-center text-xs mt-2 font-bold'>{fullname}</h1>
        </section>
        <section className='w-full text-gray-500 text-sm py-5 px-10 text-center h-auto'> 
            {title}
        </section>
        <section className='w-full flex justify-center h-auto'>
            <button onClick={showId} className='py-2 px-8 border border-black text-black text-sm rounded-full font-bold hover:bg-black hover:text-white transition-all duration-150' type="button">Hire Me</button>
        </section>
    </article>
  )
}

export default Card