import React from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/Footer'
import Course from './Course'

const Courses = () => {

  return (
   <div>
      <Navbar/>
      <div className='my-3'>
              <Course/>
      </div>
<hr />
      <Footer/>
    </div>
  )
}

export default Courses
