import React from 'react'

const SoluCards = ({ icon, head, para }) => {
  return (
    <div className='devParent group relative flex flex-col md:flex-row items-start gap-6 max-w-[36rem] cursor-pointer bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-200/50 hover:-translate-y-2 mx-auto'>
      
      {/* Background Decorator */}
      <div className='absolute top-0 right-0 w-20 h-20 bg-[#FFB600] opacity-0 group-hover:opacity-5 blur-3xl transition-opacity duration-500 rounded-full'></div>

      {/* Icon Section */}
      <div className='devIcon shrink-0 p-4 bg-zinc-50 rounded-2xl group-hover:bg-[#FFB600]/10 transition-colors duration-500'>
        <img 
          className='h-16 w-16 md:h-20 md:w-20 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3' 
          src={icon} 
          alt={head} 
        />
      </div>

      {/* Text Content */}
      <div className='flex flex-col gap-3'>
        <h3 className='text-xl md:text-2xl font-black capitalize text-zinc-900 tracking-tighter group-hover:text-[#FFB600] transition-colors'>
          {head}
        </h3>
        <p className='text-zinc-500 text-sm md:text-base leading-relaxed font-medium'>
          {para}
        </p>
        
        {/* Subtle "Read More" line indicator */}
        <div className='w-8 h-[2px] bg-zinc-200 group-hover:w-16 group-hover:bg-[#FFB600] transition-all duration-500 rounded-full mt-2'></div>
      </div>
    </div>
  )
}

export default SoluCards