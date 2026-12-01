import React from 'react'
import { FaTruckMoving } from "react-icons/fa";
import { FaSyncAlt } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi";
import { FaHeadset } from "react-icons/fa";




import Button from './Button'
import SpecialItems from './SpecialItems'
import bagImage from '../images/pic1.png'
import watchesImage from '../images/pic2.png'
import shoesImage from '../images/pic3.png'
import Firstsection from './Firstsection.jsx';



const specialItem = [
    {
        img: bagImage,
        title: "Bags",
        desc: 'this is short description for Bags.',
        link: '/bag'
    },
    {
        img: watchesImage,
        title: "Watches",
        desc: 'this is short description for Watches.',
        link: '/bag2'
    },
    {
        img: shoesImage,
        title: "Shoes",
        desc: 'this is short description for Shoes.',
        link: '/bag3'
    },
]

const firstSectionItems = [
    {
        icon:FaTruckMoving,
        title:'FreeShiping',
        desc:'We have delivery all of the world.' 

    },
    {
        icon:FaSyncAlt,
        title:'Easy Returns',
        desc:'Returning is possible.'

    },
    {
        icon:HiShieldCheck,
        title:'Secure Payment',
        desc:'You can pay any time safely.' 

    },
    {
        icon:FaHeadset,
        title:'24/7 Support',
        desc:'We are available.'

    },

]

const Herosection = () => {
    return (
    <div>
        <div className='flex flex-col  items-center lg:flex-row lg:gap-5  h-[60vh] w-[90vw] overflow-hidden'>
            {/* Left side */}
            <div className='flex flex-col relative lg:w-[90%]'>
                <img className='translate-y-15' src="/heroBg.png" alt="" />
                
                <div className='absolute top-10 lg:top-35 flex flex-col justify-center'>
                    <span className='text-primary-text font-semibold '>New Seasnal Arrival </span>
                    <h1 className='text-2xl lg:text-6xl font-bold tracking-wide my-1 lg:my-3'>Elevate your <br /> Everyday Style</h1>
                    <p className='hidden lg:flex max-w-60 lg:max-w-137.5 text-gray-700/80 my-3'>Discover timeless fashion pieces designed to elevate your everyday look. From stylish accessories to elegant essentials, find the perfect touch for every occasion.</p>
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

        {/*parent div   */}
        <div >


            {/*first Task     */}
            <div className='flex lg:w-[90vw]  mt-10'>
                {
                    firstSectionItems.map((item) =>(
                        <Firstsection data= {item} />
                    ))
                }
            </div>



        </div>




    </div>

    )
        
}


export default Herosection