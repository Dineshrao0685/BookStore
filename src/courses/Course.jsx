import React, { useEffect, useState } from 'react'
// import list from "../../public/booklist.json"
import Cards from '../components/Cards'
import { Link } from 'react-router-dom'
import axios from "axios"
const Course = () => {
  const [Book, setBook] = useState([ ])
  useEffect(()=>{
const getbook = async()=>{
  try{
    const res = await axios.get("http://localhost:4001/book");
    console.log(res.data)
    setBook(res.data)
  } catch(error){
     console.log(error)
  }
};
getbook();
  },[])
    //  const Filterdata = list.filter((data)=>data.category === "Free");
  return (
    <>
    <div className='bg-white text-black flex flex-col justify-center p-5 gap-7 items-centera text-center'>
<h1 className='md:text-4xl text-2xl font-bold'>We're delighted to have you <span className='text-pink-600'> Here!</span></h1>
<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto impedit ex ipsam, deserunt, deleniti magnam vel optio obcaecati officia, saepe veniam dignissimos. Maxime cupiditate similique, itaque a blanditiis praesentium natus dignissimos explicabo illo delectus vitae ullam. Quibusdam soluta quos, quod magnam facere iusto unde nesciunt facilis blanditiis architecto qui molestiae?</p>
<Link to={"/"}>
<span>
<button className='p-2 bg-pink-600 rounded-md text-white w-16'>Back</button>
</span>
</Link>
    </div>
    {/* //cards */}
<div className='flex text-center justify-center'>
<div className="cards mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        {Book.map((items)=>{ return <Cards key={items.id} item={items}/>})}
    </div>
    </div>
</>
  )
}

export default Course
