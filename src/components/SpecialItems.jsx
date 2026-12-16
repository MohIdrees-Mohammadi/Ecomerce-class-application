import React from 'react'
import Button from './Button'

const SpecialItems = ({data}) => {
  return (
    <div className='shadow-custom lg:pr-5 p-2 rounded lg:rounded-xl bg-primary-color flex flex-col lg:flex-row  items-center gap-4'>
        <img className='w-10 lg:w-30' src={data.img} alt="" />
        <div>
            <h1 className='font-bold text-[12px]  text-center lg:text-left lg:text-[16px]'>{data.title}</h1>
        <p className='text-[10px] text-center lg:text-left lg:text-[14px]'>{data.desc}</p>
        <Button text = {"Shop Now "} />
        </div>
    </div>
  )
}

export default SpecialItems