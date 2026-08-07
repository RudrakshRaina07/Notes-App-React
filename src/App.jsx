import React from 'react'

const App = () => {
  return (
    <div className='h-screen bg-black'>
      <form className='p-10 flex items-start'>
        <div className='text-white flex flex-col items-start gap-10 w-1/2'>
          <input 
            type='text' 
            placeholder='Enter Notes Heading' 
            className='px-5 py-2 rounded font-medium border-2 w-full outline-none' 
          />
          <textarea 
            typeof='text' 
            placeholder='Write Details' 
            className='px-5 py-2 rounded font-medium h-32 border-2 w-full outline-none'
          />
          <button className='bg-white text-black rounded w-full px-5 py-2 font-medium outline-none'>Add</button>
        </div>
      </form>
    </div>
  )
}

export default App
