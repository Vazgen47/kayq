import React from 'react'

const MiniCard = ({ head, no, para }) => {
  return (
    <div className='group bg-white flex flex-col justify-center items-center text-center py-8 px-6 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] lg:text-start lg:items-start border-b border-zinc-100 last:border-0 lg:border-b-0 lg:border-r last:lg:border-r-0'>
      
      {/* Header & Number Section */}
      <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between w-full mb-4 relative'>
        <div className='flex items-center gap-4 justify-center lg:justify-start'>
          {/* Փոքրիկ դեղին կետիկ վերնագրից առաջ */}
          <div className='hidden lg:block w-2 h-2 bg-[#FFB600] rounded-full opacity-0 group-hover:opacity-100 transition-opacity'></div>
          <h4 className='text-xl md:text-2xl lg:text-2xl font-black text-zinc-900 uppercase tracking-tight'>
            {head}
          </h4>
        </div>
        
        {/* Մեծ թափանցիկ թիվը */}
        <h2 className='text-[5rem] font-black text-zinc-900 opacity-[0.05] group-hover:opacity-[0.1] group-hover:text-[#FFB600] transition-all duration-500 leading-none absolute -top-8 lg:-top-10 right-0'>
          {no}
        </h2>
      </div>

      {/* Paragraph Section */}
      <p className='text-zinc-500 text-sm md:text-base lg:text-[1rem] leading-relaxed lg:w-[95%] relative z-10'>
        {para}
      </p>

      {/* Hover Line Animation */}
      <div className='w-0 h-1 bg-[#FFB600] mt-6 group-hover:w-full transition-all duration-500 rounded-full'></div>
    </div>
  )
}

export default MiniCard