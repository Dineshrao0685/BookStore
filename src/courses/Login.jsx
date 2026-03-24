import React from 'react'
import {Route,Routes} from "react-router-dom"
import { Link } from 'react-router-dom'
import { useForm} from "react-hook-form"
import axios from 'axios'
import toast from 'react-hot-toast'
const Login = () => {





  


const {
  register,
  handleSubmit,
  formState: { errors }
} = useForm();

const onSubmit = async (data) => {
  try {
    const userinfo = {
     
      email: data.email,
      password: data.password
    };

    const res = await axios.post(
      "http://localhost:4001/User/login",
      userinfo
    );

    console.log(res.data);

    if (res.data) {
      toast.success("Login successfully")
      // document.getElementById("my_modal_2").close()
      setTimeout(() => {
        window.location.reload()
        
      },1000);
    }
    localStorage.setItem("Users",JSON.stringify(res.data.user))

  } catch (err) {
    console.log(err);
 toast.error("error: " + err.response?.data?.message)
  }
};

  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
{/* <button className="btn" onClick={()=>document.getElementById('my_modal_2').showModal()}>Login</button> */}
    <form onSubmit={handleSubmit(onSubmit)}>
<dialog id="my_modal_2" className="modal">
        
  <div className="modal-box bg-white text-black space-y-6 ">
    <h3 className="font-bold text-2xl">Login <span className='text-pink-600'>here...</span></h3>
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
            required:true})} />
              {errors.password && <span className='text-red-600 text-sm'>This field is required</span>}
    </div>
    <div className=' flex justify-between '>
    <button className='px-3 py-1 bg-pink-600 rounded-md text-white'>Login</button>
    <div className='flex'>
        <p>Not registered?</p>
        <Link to={"/signup"}>
        <a href="" className='text-blue-500 underline'>Signup</a>
        </Link>
    </div>
    </div>
  </div>
  <form method="dialog" className="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
    </form>
    </div>
  )
}

export default Login
