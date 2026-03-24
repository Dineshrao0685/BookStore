import React from 'react'

const Cards = ({item}) => {
  return (
    <>
    <div>
          
        <div className="card bg-slate-100  md:w-64 w-[360px] hover:scale-105 duration-700 transition-all rounded-md">
            <div className="image flex justify-center p-1">
                            <img src={item.image}alt="" className='h-44 bg-cover' />
            </div>
            <div className='bg-white m-1 rounded-md p-2'>
<div className="namebtn flex gap-3 items-center">
    <p className='font-bold text-xl'>{item.name}</p>
   <button className='rounded-xl px-2 border border-s-white bg-pink-600 text-white'>{item.category}</button>
</div>
<p>{item.title}</p>
<div className="btns flex justify-between">
    <button className='rounded-xl px-1 border border-s-black bg-white text-black'>${item.price}</button>
    <button className='rounded-xl px-2 border border-s-gray-300 bg-white text-black text-xl'>Buy now</button>
</div>
</div>
        </div>
    </div>
  </>
  )
}

export default Cards
