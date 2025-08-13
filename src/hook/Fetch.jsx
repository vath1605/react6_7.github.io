import React, { useEffect , useState } from 'react'

const Fetch = () => {
    const [api,setApi] = useState([]);
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then(res=>res.json())
        .then(data=>{
            setApi(data);
        })
        .catch(err=>{
            console.error(err);
        })
    },[])
  return (
    <main className='w-full h-screen flex flex-col gap-10 justify-center items-center'>
        <h1>{(api.length>0) ? (
            <div>
                <ul>
                    {
                        api.map((val,index)=>(
                            <li key={index}>{val.title}</li>
                        ))
                    }
                </ul>
            </div>
        ):'Loading...'}</h1>
    </main>
  )
}

export default Fetch