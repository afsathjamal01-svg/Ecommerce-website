import React from 'react'
import {assets} from '../assets/assets'

const Navbar = ({setToken}) => {
  return (
    <div className="flex items-center py-2 px-[4%] justify-between">
      <div className="flex flex-col items-center" >
      <img className="w-[max(10%,80px)]" src={assets.logo} alt="Logo" />
      <h1 className='text-lg sm:text-xl md:text-2xl font-semibold text-purple-900'>ADMIN PANEL</h1>
      </div>
      <button onClick={()=>setToken('')}    className="bg-white text-purple-900 px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm border border-purple-900">Logout</button>
    </div>
  )
}

export default Navbar
