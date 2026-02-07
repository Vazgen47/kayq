import React from 'react'
import { useNavigate } from 'react-router-dom';

const LatestItems = ({ img, head, date = "2024", category = "Tech" }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    const slug = head.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
    navigate(`/blogs/${slug}`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className='flex items-center gap-5 w-full max-w-[600px] p-5 bg-white rounded-3xl cursor-pointer shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(255,182,0,0.1)] hover:-translate-y-2 transition-all duration-500 border border-zinc-100 group relative overflow-hidden'
    >
      
      {/* Image Section with Overlay Effect */}
      <div className='relative overflow-hidden rounded-[1.5rem] min-w-[100px] h-[100px] sm:min-w-[130px] sm:h-[130px] shrink-0 shadow-inner bg-zinc-100'>
        <img 
          className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' 
          src={img} 
          alt={head}
        />
        <div className='absolute inset-0 bg-[#FFB600]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
      </div>

      {/* Info Section */}
      <div className='flex flex-col justify-center gap-1 w-full'>
        
        <div className='flex items-center gap-3 mb-1'>
          <span className='px-3 py-1 bg-zinc-100 text-[#FFB600] text-[10px] font-black uppercase tracking-tighter rounded-full group-hover:bg-[#FFB600] group-hover:text-black transition-all'>
            {category}
          </span>
          <span className='text-[11px] text-zinc-400 font-bold uppercase'>{date}</span>
        </div>

        <h4 className='text-[1rem] sm:text-[1.25rem] font-black text-zinc-900 leading-tight group-hover:text-[#FFB600] transition-colors line-clamp-2 tracking-tight'>
          {head}
        </h4>
        

      </div>

      {/* Subtle Side Decorator */}
      <div className='absolute right-0 top-0 h-full w-1 bg-transparent group-hover:bg-[#FFB600] transition-all duration-500'></div>
    </div>
  )
}

export default LatestItems