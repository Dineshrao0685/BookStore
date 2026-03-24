

import Cards from './Cards';
import axios from "axios"
import React, { useEffect, useState } from 'react'
const Freebook = () => {
    // const Filterdata = list.filter((data)=>data.category === "Free");
// console.log(Filterdata)

  const [Book, setBook] = useState([ ])
  useEffect(()=>{
const getbook = async()=>{
  try{
    const res = await axios.get("http://localhost:4001/book");
    console.log(res.data)
    setBook(res.data.filter((data)=>data.category === "Free"))
  } catch(error){
     console.log(error)
  }
};
getbook();
  },[])

  return (

    <div>
    <div className='m-3'>
    <h1 className='font-bold text-xl '>Free offered courses</h1>
    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime suscipit laborum necessitatibus quo voluptatem. Soluta! Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, ad.</p>
    </div>
    <div className='flex justify-center'>
    <div className="cards flex overflow-x-scroll m-3 gap-5 no-scrollbar w-[90%] scrollbar-dark">
        {Book.map((items)=>{ return <Cards key={items.id} item={items}/>})}
    </div>
</div>
    </div>
  )
}

export default Freebook
