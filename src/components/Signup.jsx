import React from 'react'
import { Link,  useLocation, useNavigate } from 'react-router-dom'
import Login from '../courses/Login'
import { useForm} from "react-hook-form"
import axios from "axios"
import toast from 'react-hot-toast'
const Signup = () => {
 

const Navigate = useNavigate()
const location = useLocation()
const from = location.state?.form?.pathname || "/"


  
    const {
      register,
      handleSubmit,
      formState: { errors }
    } = useForm();
    
    // const onSubmit = async (data) => {
    //   // console.log(data); 
    //   const userinfo = {
    //     name : data.name,
    //     email : data.email,
    //     password: data.password
    //   }
    //   await axios.post("http://localhost:4001/User/signup",userinfo)
    //   .then((res)=>{
    //     console.log(res.data);
    //     if(res.data){
    //       alert("Sign up successfully")
    //     }
    //   }).catch((err)=>{
    //     console.log(err)
    //     alert("erroe: " + err)
    //   })
    // };
   const onSubmit = async (data) => {
  try {
    const userinfo = {
      name: data.name,
      email: data.email,
      password: data.password
    };

    const res = await axios.post(
      "http://localhost:4001/User/signup",
      userinfo
    );

    console.log(res.data);

    if (res.data) {
  
      toast.success("Sign up successfully")
      setInterval(() => {
        window.location.reload()
        
      },300);
      Navigate(from,{replace:true})
    }
    localStorage.setItem("Users",JSON.stringify(res.data.user))

  } catch (err) {
    console.log(err);

          toast.error("error: " + err.response?.data?.message)
  }
};




  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
      <div className='w-full bg-white flex items-center justify-center   h-screen'>
  <div className=" bg-white text-black space-y-6 md:w-1/2 w-full border border-s-gray-300 rounded-md p-6 ">
  <div className='flex justify-between'>
        <h3 className="font-bold text-2xl">Signup <span className='text-pink-600'>here...</span></h3>
<Link to={"/"}>
    <button className='text-3xl'>×</button>
    </Link>
  </div>

    <div className='flex flex-col gap-2'>
        <label htmlFor="ii" >Name</label>
    <input type="text" id='ii' className='bg-slate-100 outline-none border border-s-gray-300 rounded-md w-3/4 p-1' placeholder='Enter your name' {...register("name", {
            required:true
          })} />
                {errors.name && <span className='text-red-600 text-sm'>This field is required</span>}
    </div>
    <div className='flex flex-col gap-2'>
        <label htmlFor="ii" >Email</label>
    <input type="text" id='ii' className='bg-slate-100 outline-none border border-s-gray-300 rounded-md w-3/4 p-1' placeholder='Enter your email' {...register("email", {
            required:true
          })} />
                {errors.email && <span className='text-red-600 text-sm'>This field is required</span>}
    </div>
    <div className='flex flex-col gap-2'>
        <label htmlFor="ii" >Password</label>
    <input type="text" id='ii' className='bg-slate-100 outline-none border border-s-gray-300 rounded-md w-3/4 p-1' placeholder='Enter your Password'  {...register("password", {
            required:true
          })}/>
                {errors.password && <span className='text-red-600 text-sm'>This field is required</span>}
    </div>
    <div className=' flex justify-between '>
    <button className='px-3 py-1 bg-pink-600 rounded-md text-white'>Signup</button>
    <div className='flex'>
        <p>Have account?</p>
        <Link to={"/"}>
        <a href="" className='text-blue-500 underline'>Login</a>
        </Link>
     {/* <a className='text-blue-500 underline cursor-pointer' onClick={()=>document.getElementById('my_modal_2').showModal()}>
        Login
          </a>
           <Login/> */}
    </div>
    </div>
  </div>
</div>
</form>
</div>
  )
}

export default Signup
