import React from 'react'
import Herosection from '../components/Herosection'
import ShopbyCategory from '../components/ShopbyCategory'
import FirstSection from '../components/Firstsection'
import Thelastbox from  '../components/Thelastbox'

const Home = () => {
  return (
    <main>
      <Herosection />
      <FirstSection />
      <ShopbyCategory />
      <Thelastbox />
    </main>
  )
}

export default Home