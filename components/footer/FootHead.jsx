import React from 'react'

const FootHead = ({ head }) => {
  return (
    <div className='flex flex-col items-center md:items-start gap-2 mb-2'>
      <h3 className='text-xl md:text-2xl uppercase font-black text-zinc-900 tracking-tighter'>
        {head}
      </h3>
      {/* Դեկորատիվ գիծ վերնագրի տակ */}
      <div className='w-8 h-1 bg-[#FFB600] rounded-full'></div>
    </div>
  )
}

export default FootHead