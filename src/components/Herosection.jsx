import React from 'react'
import Button from './Button'
import SpecialItems from './SpecialItems'


const specialItem = [
    {
        img: "https://img.magnific.com/free-vector/classic-brown-leather-briefcase_98292-4121.jpg?semt=ais_hybrid&w=740&q=80",
        title: "Bag 1",
        desc: 'this is short description for 1',
        link: '/bag'
    },
    {
        img: "https://img.magnific.com/free-vector/classic-brown-leather-briefcase_98292-4121.jpg?semt=ais_hybrid&w=740&q=80",
        title: "Bag 2",
        desc: 'this is short description for 1',
        link: '/bag2'
    },
    {
        img: "https://img.magnific.com/free-vector/classic-brown-leather-briefcase_98292-4121.jpg?semt=ais_hybrid&w=740&q=80",
        title: "Bag 3",
        desc: 'this is short description for 1',
        link: '/bag3'
    },
]

const Herosection = () => {
    return (
        <div className='flex flex-col  items-center lg:flex-row lg:gap-5  h-[60vh] w-[90vw] overflow-hidden'>
            {/* Left side */}
            <div className='flex flex-col relative lg:w-[90%]'>
                <img className='translate-y-15' src="/heroBg.png" alt="" />
                
                <div className='absolute top-10 lg:top-35 flex flex-col justify-center'>
                    <span className='text-primary-text font-semibold '>New Seasnal Arrival </span>
                    <h1 className='text-2xl lg:text-6xl font-bold tracking-wide my-1 lg:my-3'>Elevate your <br /> Everyday Style</h1>
                    <p className='hidden lg:flex max-w-60 lg:max-w-137.5 text-gray-700/80 my-3'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Est at ullam totam, nobis obcaecati quia accusantium .</p>
                    {/* hero buttons  */}
                    <div className='flex gap-3 mt-3 lg:mt-0'>
                        <Button className='bg-gray-100 border border-gray-200 ' text={"Shop Now"} />
                        <Button className='hidden lg:flex bg-gray-900 border border-black text-gray-100 ' text={"Explore Collection"} />
                    </div>
                 </div>
            </div>

            {/* Right side */}
            <div className='flex justify-center  lg:flex-col lg:w-[35%]  lg:mt-0 lg:pt-10 gap-10 '>
                {
                    specialItem.map((card) => (
                        <SpecialItems data={card} />
                    ))
                }
            </div>
        </div>
    )
}

export default Herosection