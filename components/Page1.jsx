import React, { useState } from 'react';
import Page1Content from './Page1Content';
import Page1Slider from './Page1Slider';
import slide1 from '../assets/slide1.svg';
import slide2 from '../assets/slide2.svg';
import slide3 from '../assets/slide3.svg';

const Page1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      head: 'Program for Startup Acceleration',
      para: 'Pitch your business idea and sign up for our free startup tech accelerator program.',
      img: slide1
    },
    {
      head: 'Case Study',
      para: 'Learn why we are the market leaders in our field to what our clients and customers have to say',
      img: slide2
    },
    {
      head: 'Process',
      para: 'Choose a procedure that fits your company aims and aspirations to personalize our collaboration',
      img: slide3
    }
  ];

  const totalSlides = slides.length;

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % totalSlides);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <div className='mt-10 md:mt-20 p-4 flex flex-col w-full max-w-[1600px] mx-auto overflow-hidden relative group'>
      
      {/* Մեծ կոնտեյներ սլայդների համար */}
      <div 
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className='min-w-full flex items-center justify-center px-6 md:px-20'>
            <div className='flex flex-col md:flex-row items-center justify-between w-full gap-10'>
              
              {/* Տեքստային մաս */}
              <div className="w-full md:w-1/2">
                <Page1Content head={slide.head} para={slide.para} />
              </div>

              {/* Նկարի մաս */}
              <div className="w-full md:w-1/2 flex justify-center">
                <Page1Slider source={slide.img} />
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons (Desktop) - Հայտնվում են միայն hover-ի ժամանակ */}
      <button 
        onClick={handlePrev} 
        className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/80 backdrop-blur-md rounded-full items-center justify-center shadow-lg hover:bg-[#FFB600] transition-all duration-300 opacity-0 group-hover:opacity-100 z-20"
      >
        <i className="ri-arrow-left-s-line text-2xl font-bold"></i>
      </button>

      <button 
        onClick={handleNext} 
        className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/80 backdrop-blur-md rounded-full items-center justify-center shadow-lg hover:bg-[#FFB600] transition-all duration-300 opacity-0 group-hover:opacity-100 z-20"
      >
        <i className="ri-arrow-right-s-line text-2xl font-bold"></i>
      </button>

      {/* Pagination dots (Սիրուն կետիկներ ներքևում) */}
      <div className="flex justify-center gap-3 mt-10">
        {slides.map((_, i) => (
          <div 
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${currentIndex === i ? 'w-8 bg-[#FFB600]' : 'w-2 bg-zinc-300'}`}
          />
        ))}
      </div>

      {/* Mobile Controls */}
      <div className='flex justify-center gap-10 mt-8 md:hidden'>
        <i onClick={handlePrev} className="text-4xl ri-arrow-left-circle-fill text-zinc-800 active:scale-90 transition-transform"></i>
        <i onClick={handleNext} className="text-4xl ri-arrow-right-circle-fill text-zinc-800 active:scale-90 transition-transform"></i>
      </div>
    </div>
  );
};

export default Page1;