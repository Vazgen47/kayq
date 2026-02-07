import React from 'react'

const DevItems = ({ icons, name }) => {
  return (
    <div className='devParent group flex items-center flex-col gap-4 cursor-pointer transition-all duration-500 py-6 px-8 rounded-2xl hover:bg-zinc-50 border border-transparent hover:border-zinc-100 hover:shadow-xl hover:shadow-zinc-200/50 w-[140px] md:w-[160px]'>
        
        {/* Icon Container with animation classes */}
        <div className='devIcon relative flex items-center justify-center'>
            <div className='absolute inset-0 bg-[#FFB600] opacity-0 group-hover:opacity-20 blur-xl rounded-full transition-opacity duration-500'></div>
            <img 
              className='h-14 w-14 object-contain relative z-10 transition-transform duration-500 group-hover:scale-110' 
              src={icons} 
              alt={`${name} icon`} 
            />
        </div>

        {/* Name with subtle typography */}
        <h5 className='capitalize text-xs md:text-sm font-black text-zinc-400 group-hover:text-zinc-900 transition-colors duration-300 tracking-wider text-center'>
          {name}
        </h5>

    </div>
  )
}

export default DevItems