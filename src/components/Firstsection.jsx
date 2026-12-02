import React from 'react'
import { FaTruckMoving } from "react-icons/fa";
import { FaSyncAlt } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi";
import { FaHeadset } from "react-icons/fa";

import Items from './Items';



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

const FirstSection = () => {

  return (
    <div>

        <div className='flex lg:w-[90vw]  mt-10 '>
                {
                    firstSectionItems.map((item) =>(
                        <Items data= {item} />
                    ))
                }
            </div>
    </div>
  )
}

export default FirstSection;