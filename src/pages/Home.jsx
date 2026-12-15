import React from 'react'
import Herosection from '../components/Herosection'
import FirstSection from '../components/Firstsection'
import ShopbyCategory from '../components/ShopbyCategory'
import Thelastbox from  '../components/Thelastbox'
import BestSellingProducts from '../components/BestSellingProducts'
import axios from 'axios'

const Home = () => {


  const users = async() => {
    const token = localStorage.getItem("token")
    try {
      const res = await axios.get("http://localhost:3001/api/students", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      console.log(res.data)
    } catch (error) {
      console.log(error)
    }
  }



  return (
    <main>
      <button onClick={users}>getUsers</button>
      <Herosection />
      <FirstSection />
      <BestSellingProducts />
      <ShopbyCategory />
      <Thelastbox />

      





    </main>
  )
}

export default Home