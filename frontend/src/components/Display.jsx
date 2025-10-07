import React from 'react'
import { Route, Routes } from 'react-router-dom'
import DisplayHome from './DisplayHome'
const Display = () => {
  return (
    <div className='w-[100%] m-2 px-6 pt- rounded-xl bg-[#121212] text-white overflow-auto lg:w-[78%] lg:ml-0 mb'>
      <Routes>
        <Route path='/' element={<DisplayHome/>}/>
      </Routes>
    </div>
  )
}

export default Display