import React from 'react'
import Herosection from '../components/Herosection'
import ShopbyCategory from '../components/ShopbyCategory'
import FirstSection from '../components/Firstsection'

const Home = () => {
  return (
    <main>
      <Herosection />
      <FirstSection />
      <ShopbyCategory />
    </main>
  )
}

export default Home