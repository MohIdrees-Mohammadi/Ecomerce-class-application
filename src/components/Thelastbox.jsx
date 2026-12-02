import React from 'react'
import { FiAward, FiTag, FiShield, FiGlobe } from 'react-icons/fi'
import img01 from '../images/img01.jpg'
import img02 from '../images/img02.jpg'
import img03 from '../images/img03.jpg'



const offers = [
    {
        title: "Summer Sale",
        discount: "Up to 50% Off",
        desc: "On selected items",
        img: img01,
        bg: "bg-orange-50"
    },
    {
        title: "New Arrivals",
        discount: "Check out latest",
        desc: "Trends for you",
        img: img02,
        bg: "bg-blue-50"
    },
    {
        title: "Big Deals",
        discount: "Up to 70% Off",
        desc: "Limited time offer",
        img: img03,
        bg: "bg-orange-50"
    }
]

const features = [
    {
        title: "Top Quality",
        desc: "Premium products only",
        icon: <FiAward />
    },
    {
        title: "Best Prices",
        desc: "Unbeatable deals",
        icon: <FiTag />
    },
    {
        title: "Secure Shopping",
        desc: "Safe and secure",
        icon: <FiShield />
    },
    {
        title: "Worldwide Delivery",
        desc: "Fast shipping worldwide",
        icon: <FiGlobe />
    }
]

const Thelastbox = () => {
    return (
        <section className=' mt-4 mb-10 '>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4' >

                {
                    offers.map((item, index) => (
                        <div
                            key={index}
                            className={`${item.bg} rounded-2xl p-4 flex items-center justify-between min-h-35 overflow-hidden`}
                        >
                            <div className='flex flex-col gap-1'>
                                <span className='text-xs text-gray-600'>
                                    {item.title}
                                </span>

                                <h2 className='font-bold text-lg'>
                                    {item.discount}
                                </h2>

                                <p className='text-xs text-gray-600'>
                                    {item.desc}
                                </p>

                                <button className='text-sm font-semibold mt-2 text-left hover:underline'>
                                    Shop Now →
                                </button>
                            </div>

                            <img
                                className='w-24 h-28 object-cover rounded-xl'
                                src={item.img}
                                alt={item.title}
                            />
                        </div>
                    ))

                }

            </div>

            <div className='grid grid-cols-2 lg:grid-cols-4 gap-5 mt-7 pt-5 border-t border-gray-200'>

                {
                    features.map((item, index) => (
                        <div
                            key={index}
                            className='flex items-center gap-3'
                        >
                            <span className='text-2xl text-gray-600'>
                                {item.icon}
                            </span>

                            <div>
                                <h3 className='font-bold text-sm'>
                                    {item.title}
                                </h3>

                                <p className='text-xs text-gray-500'>
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))
                }

            </div>

        </section>
    )
}

export default Thelastbox


