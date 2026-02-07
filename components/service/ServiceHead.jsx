import React from 'react'

const ServiceHead = ({ icon, head, isActive }) => {
  return (
    <div className={`
      group flex items-center gap-4 cursor-pointer w-full p-4 rounded-2xl transition-all duration-500
      ${isActive ? 'bg-zinc-900 text-[#FFB600] shadow-xl' : 'bg-white text-zinc-500 hover:bg-zinc-50'}
    `}>
        {/* Icon Container */}
        <div className={`
          w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-500
          ${isActive ? 'bg-[#FFB600] text-black' : 'bg-zinc-100 text-zinc-400 group-hover:text-black group-hover:rotate-12'}
        `}>
            <i className={`${icon} text-xl`}></i>
        </div>

        {/* Text */}
        <h4 className={`
          text-sm md:text-md font-black uppercase tracking-widest transition-all
          ${isActive ? 'text-white' : 'group-hover:text-zinc-900'}
        `}>
          {head}
        </h4>

        {/* Active Indicator Arrow */}
        {isActive && (
          <div className='ml-auto'>
            <i className="ri-arrow-right-s-line text-2xl animate-pulse"></i>
          </div>
        )}
    </div>
  )
}

export default ServiceHead