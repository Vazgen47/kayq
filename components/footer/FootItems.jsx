import React from 'react'

const FootItems = ({ item }) => {
  return (
    <li className='group flex items-center gap-2 capitalize text-sm md:text-base font-medium text-zinc-500 cursor-pointer transition-all duration-300 hover:text-[#FFB600]'>
      
      {/* Փոքրիկ սլաք, որը հայտնվում է hover-ի ժամանակ */}
      <span className='w-0 h-[2px] bg-[#FFB600] transition-all duration-300 group-hover:w-3'></span>
      
      <span className='transition-all duration-300 group-hover:translate-x-1'>
        {item}
      </span>
    </li>
  )
}

export default FootItems