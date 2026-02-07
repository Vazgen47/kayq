import React from 'react'
import FootHead from './FootHead'
import Footitems from './FootItems'
import spon1 from '../../assets/spon1.png'
import spon2 from '../../assets/spon2.png'
import spon3 from '../../assets/spon3.png'
import spon4 from '../../assets/spon4.png'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='grid item-center gap-12 w-full mt-32 pb-12 md:grid-cols-2 lg:grid-cols-4 lg:px-6 max-w-[1700px] mx-auto border-t border-zinc-200 pt-20 bg-white'>
      
      {/* Services Column */}
      <div className='w-full flex flex-col items-center md:items-start gap-5 md:px-9'>
        <FootHead head='Ծառայություններ'/>
        <ul className='flex flex-col items-center md:items-start gap-4'>
            <Footitems item='Web Development'/>
            <Footitems item='App Development'/>
            <Footitems item='SMM & Marketing'/>
            <Footitems item='Graphic Design'/>
            <Footitems item='DevOps & Infra'/>
        </ul>
      </div>

      {/* Industries Column */}
      <div className='w-full flex flex-col items-center md:items-start gap-5 md:px-9'>
        <FootHead head='Ոլորտներ'/>
        <ul className='flex flex-col items-center md:items-start gap-4'>
            <Footitems item='Էլեկտրոնային առևտուր'/>
            <Footitems item='Անշարժ գույք'/>
            <Footitems item='Կրթություն և LMS'/>
            <Footitems item='Բժշկական Tech'/>
            <Footitems item='FinTech'/>
        </ul>
      </div>

      {/* Company Column */}
      <div className='w-full flex flex-col items-center md:items-start gap-5 md:px-9'>
        <FootHead head='Ընկերություն'/>
        <ul className='flex flex-col items-center md:items-start gap-4'>
            <Footitems item='Մեր մասին'/>
            <Footitems item='Բլոգ'/>
            <Footitems item='Կարիերա'/>
            <Footitems item='Մեր պրոցեսը'/>
            <Footitems item='Հետադարձ կապ'/>
        </ul>
      </div>

      {/* Contact Column - ԳԱԶԱՆ ՏԱՐԲԵՐԱԿՈՎ */}
      <div className='w-full flex flex-col items-center md:items-start gap-5 px-9'>
        <FootHead head='Կապ մեզ հետ'/>
        
        <div className='flex flex-col gap-3 items-center md:items-start'>
          <a href="tel:+37477430886" className='text-lg font-black text-zinc-900 hover:text-[#FFB600] transition-colors tracking-tighter'>
            +374 (77) 43-08-86
          </a>
          <a href="tel:+37499430886" className='text-lg font-black text-zinc-900 hover:text-[#FFB600] transition-colors tracking-tighter'>
            +374 (99) 43-08-86
          </a>
          <a href="mailto:programmer.2010.06@gmail.com" className='text-sm font-bold text-zinc-500 hover:text-black transition-colors'>
            programmer.2010.06@gmail.com
          </a>
        </div>
        
        <div className='grid grid-cols-3 gap-3 mt-4'>
            <a href="https://tiktok.com/mkheyan_engineering" target="_blank" rel="noreferrer" className='group cursor-pointer border border-zinc-200 rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#FFB600] hover:border-[#FFB600] transition-all duration-500'>
              <i className="text-xl ri-tiktok-fill group-hover:text-white"></i>
            </a>
            <a href="mailto:programmer.2010.06@gmail.com" className='group cursor-pointer border border-zinc-200 rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#FFB600] hover:border-[#FFB600] transition-all duration-500'>
              <i className="text-xl ri-mail-fill group-hover:text-white"></i>
            </a>
            <a href="https://instagram.com/mkheyan_engineering" target="_blank" rel="noreferrer" className='group cursor-pointer border border-zinc-200 rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#FFB600] hover:border-[#FFB600] transition-all duration-500'>
              <i className="text-xl ri-instagram-line group-hover:text-white"></i>
            </a>
            <a href="https://t.me/MkheyanEngineering" target="_blank" rel="noreferrer" className='group cursor-pointer border border-zinc-200 rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#FFB600] hover:border-[#FFB600] transition-all duration-500'>
              <i className="text-xl ri-telegram-line group-hover:text-white"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className='group cursor-pointer border border-zinc-200 rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#FFB600] hover:border-[#FFB600] transition-all duration-500'>
              <i className="text-xl ri-linkedin-fill group-hover:text-white"></i>
            </a>
            <a href="https://wa.me/37477430886" target="_blank" rel="noreferrer" className='group cursor-pointer border border-zinc-200 rounded-2xl w-12 h-12 flex items-center justify-center hover:bg-[#FFB600] hover:border-[#FFB600] transition-all duration-500'>
              <i className="text-xl ri-whatsapp-line group-hover:text-white"></i>
            </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='flex flex-col gap-8 mt-16 pt-10 border-t border-zinc-100 col-span-full w-full'>
        <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:px-9'>
          <div className='flex flex-col items-center md:items-start gap-2'>
            <h6 className='copyright text-sm text-zinc-400 font-medium'>
              &copy; 2024-{currentYear} Mkheyan Engineering LLC.
            </h6>
            <div className='flex gap-6 justify-center'>
              <span className='text-[10px] md:text-xs text-zinc-400 hover:text-[#FFB600] cursor-pointer font-bold uppercase tracking-widest'>Privacy Policy</span>
              <span className='text-[10px] md:text-xs text-zinc-400 hover:text-[#FFB600] cursor-pointer font-bold uppercase tracking-widest'>Terms of Service</span>
            </div>
          </div>

          <div className='flex items-center gap-6 grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-700'>
              <img className='h-7' src={spon1} alt='Partner'/>
              <img className='h-5' src={spon2} alt='Partner'/>
              <img className='h-5' src={spon3} alt='Partner'/>
              <img className='h-7' src={spon4} alt='Partner'/>
              <div className='flex border border-black rounded overflow-hidden'>          
                <span className='bg-[#FFB600] px-1.5 py-0.5 text-black text-[9px] font-black'>DMCA</span>
                <span className='bg-black text-white px-1.5 py-0.5 text-[9px] font-black'>PROTECTED</span>
              </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer