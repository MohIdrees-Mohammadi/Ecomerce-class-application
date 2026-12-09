import React from 'react'
import Herosection from '../components/Herosection'
import FirstSection from '../components/Firstsection'
import ShopbyCategory from '../components/ShopbyCategory'
import Thelastbox from  '../components/Thelastbox'
import BestSellingProducts from '../components/BestSellingProducts'

const Home = () => {
  return (
    <main>
      <Herosection />
      <FirstSection />
      <BestSellingProducts />
      <ShopbyCategory />
      <Thelastbox />
    </main>
  )
}

export default Home