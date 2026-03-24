import React, { useState } from 'react'
import Login from '../courses/Login'
import { useAuth } from '../context/authprovider'
import Logout from './Logout'

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)
const [Authuser, setAuthuser] = useAuth();

console.log("Navbar render");
console.log("Authuser:", Authuser);

  return (
    <div className='bg-pink-600 text-black px-6 py-3 sticky top-0 z-50'>

      {/* Top Navbar */}
      <div className='flex justify-between items-center'>

        {/* Logo */}
        <div className="font-bold text-2xl">
          <a href="">Bookstore</a>
        </div>

        {/* Hamburger (Mobile only) */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        {/* Desktop Menu */}
        <div className='hidden md:flex items-center gap-10'>

          <ul className='flex gap-6 text-lg'>
            <li><a href="/">Home</a></li>
            <li><a href="/courses">Course</a></li>
            <li><a href="">Contact</a></li>
            <li><a href="">About</a></li>
          </ul>

          <div className='flex items-center gap-4'>

            {/* Search */}
            <div className="flex items-center border border-black bg-slate-100 rounded-md px-2">
              <input
                type="text"
                placeholder="Search..."
                className="outline-none bg-slate-100 px-2 py-1"
              />
              <i className="fa-solid fa-magnifying-glass"></i>
   </div>
{Authuser?(<Logout/>):(
         <>

              <button className='rounded-md px-3 py-1 bg-black text-white w-full ' onClick={()=>document.getElementById('my_modal_2').showModal()}>
        Login
          </button>
           <Login/>

        </>  )
}

</div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='flex flex-col gap-4 mt-4 md:hidden'>

          <ul className='flex flex-col gap-3 text-lg'>
            <li><a href="/">Home</a></li>
            <li><a href="/courses">Course</a></li>
            <li><a href="">Contact</a></li>
            <li><a href="">About</a></li>
          </ul>

          {/* Search */}
          <div className="flex items-center border border-black bg-slate-100 rounded-md px-2">
            <input
              type="text"
              placeholder="Search..."
              className="outline-none bg-slate-100 px-2 py-1 w-full"
            />
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>

         
              <button className='rounded-md px-3 py-1 bg-black text-white w-full ' onClick={()=>document.getElementById('my_modal_2').showModal()}>
        Login
          </button>
           <Login/>
       
        </div>
      )}

    </div>
  )
}

export default Navbar
