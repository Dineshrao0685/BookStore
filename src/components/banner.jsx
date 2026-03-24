import React from 'react'
import myImg from "../assets/anaterate-a-book-3346785_1920.png"; // exact name likhna



const Banner = () => {
  return (
    <div className='flex p-3  md:flex-row flex-col'>
      <div className="left md:w-1/2 w-full mt-2 flex flex-col justify-center space-y-7">
      <h1 className='font-bold text-4xl'>
        Hello,Welcome here to learn something <span className='text-pink-600'>new everyday!!!</span>
      </h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui eligendi accusantium magni, deserunt expedita minima similique aspernatur totam optio, laboriosam, nesciunt aut deleniti.</p>
      <div className=' border-2 border-s-gray-300 p-2 rounded-md  bg-slate-100 text-black space-x-2'>
        {/* <i class="fa-solid fa-envelope"></i> */}
        <input 
  type="text" 
  placeholder="Email" 
  className="rounded-md outline-none  bg-slate-100 text-black " 
/></div>

<button className='p-2 bg-pink-600 rounded-md text-white'>Get started</button>
      </div>
      <div className="right md:w-1/2 w-full mt-2 mx-6 flex justify-center">
      <img src="https://tse4.mm.bing.net/th/id/OIP.yg_nJzrFunJNqnfOFwTLwQHaER?cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" className='w-3/4' /></div>
    </div>
  )
}

export default Banner
