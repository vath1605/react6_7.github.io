import Hello from "./Hello";

const Greeting=()=>{
  return <main className='w-full h-screen grid place-items-center bg-slate-500'>
      <h1 className='text-white text-5xl font-bold'>Hello, From React Js</h1>
      <Hello />
    </main>;
}
export default Greeting;