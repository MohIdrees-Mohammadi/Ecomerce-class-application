import React from "react";
import { FaTruckMoving } from "react-icons/fa";
import { FaSyncAlt } from "react-icons/fa";

const Firstsection = ({ data }) => {
  const Icon = data.icon;
  return (
    <div className="flex justify-around w-full">
    <div className="flex justify-between gap-4 h-20 items-center bg-gray-50 rounded-xl p-5">
          <Icon className='text-2xl' />
          <div>
          <h1 className="text-lg font-bold ">{data.title}</h1>
          <p>{data.desc}</p>
          </div>
          
        
    </div>
    </div>
  );
};

export default Firstsection;
