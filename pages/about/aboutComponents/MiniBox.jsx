import React from 'react'

const MiniBox = ({icon, head, para}) => {
  return (
    <div className='group flex flex-col justify-center items-center p-8 transition-all duration-500 hover:-translate-y-3 cursor-pointer'>
        
        {/* Icon Container with dynamic shadow and ring */}
        <div className='relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center rounded-[2.5rem] bg-zinc-50 group-hover:bg-white group-hover:ring-4 group-hover:ring-[#FFB600]/20 group-hover:shadow-2xl transition-all duration-500 mb-8'>
          
          {/* Subtle Glow behind icon on hover */}
          <div className='absolute inset-0 bg-[#FFB600] opacity-0 group-hover:opacity-10 blur-2xl rounded-full transition-opacity duration-500'></div>
          
          <img 
            className='relative z-10 w-12 md:w-16 lg:w-14 object-contain group-hover:scale-110 transition-transform duration-500' 
            src={icon} 
            alt={head} 
          />
        </div>

        <div className='flex flex-col gap-4'>
          {/* Title with Brand Accent */}
          <h3 className='text-xl md:text-2xl font-black text-center text-zinc-900 group-hover:text-[#FFB600] transition-colors tracking-tight'>
            {head}
          </h3>
          
          {/* Decorative small bar */}
          <div className='w-8 h-1 bg-[#FFB600]/30 mx-auto rounded-full group-hover:w-16 group-hover:bg-[#FFB600] transition-all duration-500'></div>

          <p className='text-center text-zinc-500 text-sm md:text-base leading-relaxed max-w-[280px] font-medium'>
            {para}
          </p>
        </div>
    </div>
  )
}

export default MiniBox