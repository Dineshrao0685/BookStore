import React from 'react'
import Navbar from '../components/navbar'
import Banner from '../components/banner'
import Freebook from '../components/freebook'
import Footer from '../components/Footer'
const Home = () => {
  return (
    <div>
          <Navbar/>
      <Banner/>
      <Freebook/>
      <hr />
      <Footer/>
    </div>
  )
}

export default Home
