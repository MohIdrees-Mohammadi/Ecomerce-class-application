import React from 'react'

const BestSellingProducts = () => {
  return (
    <section className='px-3 sm:px-5 md:px-10 lg:px-16 py-70 bg-withe '>
      <h2 className='text-3xl font-bold text-gray-900'>Best Selling Products</h2>

      <div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mt-8 '>

        <div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/women.png" alt="women" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Women</span>
        </div>
        <div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/man.png" alt="man" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Man</span>
        </div>

<div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/highheels.png" alt="high heels" />
            <span className='font-bold text-1xl md:3xl text-center '>High heels</span>
        </div>

<div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/Sunglasses.png" alt="Sunglasses" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Sunglasses</span>
        </div>

<div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/Watch1.jpg" alt="Watch" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Watch</span>
        </div>

<div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/Headphone.png" alt="Headphone" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Headphone</span>
        </div>

        <div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/Perfume.png" alt="Perfume" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Perfume</span>
        </div>


<div className='text-center'>
            <img className='w-full h-38 sm:h-45 object-contain bg-gray-100 rounded-lg' src="/Sofa.png" alt="Sofa" />
            <span className='font-bold text-1xl md:3xl text-center mt-2'>Sofa</span>
        </div>



      </div>
    </section>
  )
}

export default BestSellingProducts