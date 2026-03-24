import React from 'react'
import { useAuth } from '../context/authprovider';
import toast from 'react-hot-toast';
const Logout = () => {
    const [Authuser, setAuthuser] = useAuth()
    const handellogout= ()=>{
        try {
            setAuthuser({
                ...Authuser,
                user : null
            })
            localStorage.removeItem("Users")
            toast.success("Logout successfully")
             setTimeout(() => {
        window.location.reload()
        
      },1000);
        } catch (error) {
            toast.error("Error: " + error.message)
        }
    }
  return (
    <div>
      <button className=' px-2 py-1 bg-white text-black cursor-pointer rounded-md' onClick={handellogout}>Logout</button>
    </div>
  )
}

export default Logout
