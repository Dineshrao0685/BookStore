import { useState } from 'react'
import Navbar from './components/navbar'
import Banner from './components/banner'
import Footer from './components/Footer'
import Freebook from './components/freebook'
import {Navigate, Route,Routes} from "react-router-dom"
import Home from './home/home'
import Courses from './courses/Courses'
import Signup from './components/Signup'
import {Toaster} from 'react-hot-toast'
import { useAuth } from "./context/authprovider";

function App() {
  const [count, setCount] = useState(0)

const [Authuser, setAuthuser] = useAuth();

console.log("Navbar render");
console.log("Authuser:", Authuser);


  return (
    < > 
    <div className='bg-white text-black'>


<Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/courses' element={Authuser?<Courses/>:<Navigate to="/signup"/>} />
  <Route path='/signup' element={<Signup/>} />
</Routes>

<Toaster/>
  
      </div>  
       </>
  )
}

export default App
