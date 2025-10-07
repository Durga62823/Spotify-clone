import React from 'react'
import { Moon } from 'lucide-react';
function Header() {
  return (
    <div className="bg-black p-4 flex justify-between items-center ">
      <div className="flex items-center">
        <img
          src="https://tse2.mm.bing.net/th?id=OIP.wxIqQQgmsv3-EFhXwZ65KwAAAA&pid=Api&P=0&h=220"
          alt="Spotify Logo"
          className="h-10 w-auto"
        />
        <h1 className="text-white text-2xl ml-4"> Durga's Spotify</h1>
        
      </div>
      <Moon/>
    </div>
  )
}

export default Header