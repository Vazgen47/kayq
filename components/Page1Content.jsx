import React from "react";

const Page1Content = ({ head, para }) => {
  return (
    <div className="w-full md:w-[50%] lg:w-[45%] flex flex-col items-start justify-center p-4">
      {/* Արտաքին դեկորատիվ շրջանակը */}
      <div className="relative border-[6px] border-zinc-100 p-1 group">
        
        {/* Հիմնական բովանդակությունը (Card), որը շեղվում է hover-ի ժամանակ */}
        <div className="bg-white relative -right-4 -top-4 md:-right-8 md:-top-8 p-6 md:p-10 shadow-2xl flex flex-col items-start gap-5 transition-all duration-500 ease-in-out group-hover:-translate-x-1 group-hover:-translate-y-1">
          
          <h2 className="text-[#01345B] text-2xl md:text-4xl lg:text-5xl font-black leading-tight tracking-tighter">
            {head}
          </h2>
          
          {/* Դեղին բաժանարար գիծը */}
          <div className="w-16 h-1.5 bg-[#FFB600] rounded-full"></div>
          
          <p className="text-zinc-600 text-base md:text-lg leading-relaxed font-medium">
            {para}
          </p>
          
          {/* Կոճակ՝ սահուն անիմացիայով */}
          <button className="group relative mt-4 px-8 py-3 bg-transparent text-[#01345B] font-bold uppercase tracking-widest text-xs border-2 border-[#01345B] overflow-hidden">
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              Տեսնել Ավելին
            </span>
            <div className="absolute inset-0 bg-[#01345B] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default Page1Content;