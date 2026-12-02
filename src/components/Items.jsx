import React from "react";



const Items = ({ data }) => {
  const Icon = data.icon;
  return (
    <div className="flex justify-between w-full gap-10 ">
    <div className="flex flex-col sm:flex-row justify-center sm:justify-between w-[80%] max-w-80 md:max-w-full gap-3 md:gap-4 min-h-20 items-center bg-gray-50 rounded-xl p-4 md:p-5 relative ">
          <Icon className='text-2xl' />
          <div className=" absolute left-15">
          <h1 className="text-lg font-bold ">{data.title}</h1>
          <p>{data.desc}</p>
          </div>
          
        
    </div>
    </div>
  );
};

export default Items;
