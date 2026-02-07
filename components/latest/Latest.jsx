import React from 'react'
import latest from '../../assets/latest-main.jpg'
import latest1 from '../../assets/latest1.jpg'
import latest2 from '../../assets/latest2.jpg'
import latest3 from '../../assets/latest3.jpg'
import LatestItems from './LatestItems'

const Latest = () => {
  return (
    <div className='px-6 mt-32 max-w-[1600px] mx-auto'>
      {/* Header Section */}
      <div className='flex flex-col md:flex-row justify-between items-end gap-6 mb-16'>
        <div className='max-w-2xl'>
          <h6 className='text-xs font-black tracking-[0.4em] text-[#FFB600] uppercase mb-4 italic'>Insights & News</h6>
          <h2 className='text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter text-zinc-900'>
            Մեր վերջին <br /> <span className='text-zinc-300'>նորությունները</span>
          </h2>
        </div>
        <div className='hidden md:block w-32 h-[2px] bg-zinc-200 mb-4'></div>
      </div>

      <div className='lg:flex lg:items-start lg:gap-16'>
        {/* Main Highlight Blog */}
        <div className='w-full flex flex-col group cursor-pointer lg:w-[45%] mb-12 lg:mb-0'>
          <div className='relative overflow-hidden rounded-[2.5rem] shadow-2xl'>
            <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10'></div>
            <img
              className='w-full h-[400px] md:h-[550px] object-cover transition-transform duration-700 group-hover:scale-110'
              src={latest}
              alt='Digital Transformation'
            />
            <div className='absolute bottom-8 left-8 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500'>
               <button className='bg-[#FFB600] text-black px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest shadow-xl'>Կարդալ հիմա</button>
            </div>
          </div>
          <div className='mt-8'>
            <div className='flex items-center gap-3 mb-3'>
                <span className='bg-zinc-100 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-500'>Strategy</span>
                <span className='text-zinc-300 text-xs font-bold'>• 2026</span>
            </div>
            <h3 className='text-2xl md:text-4xl font-black leading-tight group-hover:text-[#FFB600] transition-colors tracking-tighter'>
              Ինչպես թվային տրանսֆորմացիան կարող է կրկնապատկել Ձեր վաճառքները
            </h3>
            <p className='mt-4 text-zinc-500 font-medium leading-relaxed max-w-md'>
                Բացահայտեք նորագույն տեխնոլոգիաների ազդեցությունը բիզնեսի աճի վրա և ինչպես ճիշտ ներդնել դրանք։
            </p>
          </div>
        </div>

        {/* Side Blog Items */}
        <div className='flex flex-col gap-6 lg:w-[55%]'>
          <LatestItems
            category="Tools"
            date="Feb 2026"
            img={latest1}
            head='📁 Ինչպե՞ս արագ ուղարկել մեծ ֆայլեր (առանց որակի կորստի)'
          />
          <LatestItems
            category="Backend"
            date="Jan 2026"
            img={latest2}
            head='⚡️ Node.js 22 LTS. Ինչո՞ւ է սա կարևոր Backend-ի համար'
          />
          <LatestItems
            category="Education"
            date="Jan 2026"
            img={latest3}
            head='🕵️‍♂️ ՏՏ Բառարան. Ի՞նչ է Frontend-ը և Backend-ը'
          />

          {/* Telegram Card - ԳԱԶԱՆ ՏԱՐԲԵՐԱԿ */}

        </div>
      </div>

      {/* View All Button */}
      <div className='w-full flex justify-center mt-20'>
        <button className='group flex items-center gap-4 text-zinc-900 font-black uppercase tracking-[0.2em] text-sm'>
          <span className='border-b-2 border-zinc-900 pb-1 group-hover:text-[#FFB600] group-hover:border-[#FFB600] transition-all'>Տեսնել բոլոր բլոգները</span>
          <i className="ri-arrow-right-line text-xl group-hover:translate-x-2 transition-transform"></i>
        </button>
      </div>
    </div>
  )
}

export default Latest