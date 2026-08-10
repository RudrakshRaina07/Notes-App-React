import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) =>{
    e.preventDefault();

    const copyTask = [...task]
    copyTask.push({title, details})
    setTask(copyTask)
    
    setTitle('')
    setDetails('')
  }
  
  const deleteNote = (idx) => {
    const copyTask = [...task]
    
    copyTask.splice(idx, 1);

    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className=' flex flex-col items-start gap-10 w-1/2 p-10'>
          <h1 className='font-bold text-3xl'>Add Notes</h1>
          <input 
            type='text' 
            placeholder='Enter Notes Heading' 
            className='px-5 py-2 rounded font-medium border-2 w-full outline-none' 
            value={title}
            onChange={(e) =>{
              setTitle(e.target.value)
            }}
          />
          <textarea 
            typeof='text' 
            placeholder='Write Details' 
            className='px-5 py-2 rounded font-medium  border-2 w-full h-45 outline-none'
            value={details}
            onChange={(e) => {
              setDetails(e.target.value)
            }}
          />
          <button className='bg-white active:scale-95 text-black rounded w-full px-5 py-2 font-medium outline-none'>Add</button>
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='font-bold text-3xl'>Recent Notes</h1>
        <div className='mt-10 flex flex-wrap gap-5 h-[90%] overflow-auto'>
            {task.map(function(elem, idx){
              return <div key={idx} className='bg-cover flex flex-col justify-between items-start rounded-xl h-52 w-42 text-black px-5 py-3 bg-[url(https://imgs.search.brave.com/8Wit9w-9jlxV_FRsbLhIcpXpM6V_fnPjm1rr9LZRzQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDkv/MzEzLzYyOS9zbWFs/bC90b3JuLXBhcGVy/LWNsaXAtYXJ0LWZy/ZWUtcG5nLnBuZw)] '>
                <div> 
                  <h3 className='text-xl font-bold leading-tight' >{elem.title}</h3>
                  <p className='leading-tight text-gray-500 mt-4 font-medium'>{elem.details}</p>
                </div>
                <button 
                  onClick={()=>{
                    deleteNote(idx)
                  }} 
                  className='p-1 bg-red-500 text-xs rounded-full text-white cursor-pointer active:scale-95 w-full'>Delete
                </button>
              </div>
            })}
        </div>
      </div>
    </div>
  )
}

export default App
