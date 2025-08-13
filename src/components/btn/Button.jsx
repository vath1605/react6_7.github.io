const Button = ({type,children,handleClick}) => {
  return (
    <button onClick={handleClick} type={type} 
    className='bg-red-800 px-8 py-2 font-bold text-lg 
    text-white rounded-lg shadow-md shadow-gray-500 
    active:translate-y-1 active:translate-x-1 active:shadow-none 
    transition-all'>
        {children}
    </button>
  )
}

export default Button