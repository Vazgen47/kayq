import React from 'react'

const ServiceItem = ({ item }) => {
  return (
    <div className='group flex items-center gap-3 ml-2 mt-3 cursor-pointer py-1 px-2 rounded-lg transition-all duration-300 hover:translate-x-2'>
      
      {/* Փոքրիկ սլաք կամ Check-icon */}
      <div className='flex items-center justify-center w-5 h-5 rounded-full bg-zinc-100 group-hover:bg-[#FFB600] transition-colors duration-300'>
        <i className="ri-check-line text-[10px] text-zinc-400 group-hover:text-black font-bold"></i>
      </div>

      {/* Տեքստը */}
      <h4 className='text-sm md:text-base font-bold text-zinc-600 group-hover:text-zinc-900 transition-colors tracking-tight'>
        {item}
      </h4>

    </div>
  )
}

export default ServiceItem