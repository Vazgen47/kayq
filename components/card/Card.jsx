import React from "react";

const Card = ({ icon, head, para }) => {
  // Ստեղծում ենք slug-ը մեկ անգամ, որպեսզի կոդը չծանրաբեռնենք return-ի մեջ
  const slug = head
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');

  return (
    <div className="relative m-4 px-8 py-12 bg-white rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-zinc-100 overflow-hidden group transform transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] cursor-pointer max-w-[33rem]">
      
      {/* Դեկորատիվ բլուր էֆեկտ հետնաֆոնում */}
      <div className="absolute -right-6 -top-6 w-32 h-32 bg-[#FFB600] opacity-0 group-hover:opacity-15 blur-3xl rounded-full transition-all duration-700"></div>

      {/* Icon Container */}
      <div className="relative z-10 w-20 h-20 flex items-center justify-center bg-zinc-50 rounded-[1.5rem] group-hover:bg-[#FFB600] group-hover:rotate-[360deg] transition-all duration-700">
        <img 
          className="h-10 w-10 object-contain group-hover:brightness-0 group-hover:invert transition-all duration-700" 
          src={icon} 
          alt={`${head} icon`} 
        />
      </div>

      <div className="mt-10 relative z-10">
        <h3 className="capitalize font-black text-2xl lg:text-[1.8rem] text-zinc-900 group-hover:text-[#FFB600] transition-colors duration-500 tracking-tight">
          {head}
        </h3>
        
        {/* Անիմացիոն գիծ */}
        <div className="w-12 h-1.5 bg-[#FFB600] mt-4 group-hover:w-24 transition-all duration-500 rounded-full"></div>

        <p className="text-zinc-500 text-sm lg:text-[1.1rem] mt-6 leading-relaxed font-medium">
          {para}
        </p>
      </div>

      {/* "Learn More" սլաքը */}
      <div className="absolute bottom-8 right-8 flex items-center gap-2 text-xs font-black text-zinc-400 group-hover:text-black transition-all mt-3 uppercase tracking-widest">
        <a href={`/blogs/${slug}`} className="flex items-center gap-2">
          <span>Ավելին</span>
          <i className="ri-arrow-right-up-line text-xl"></i>
        </a>
      </div>
    </div> // Սա բացակայում էր ձեր կոդում
  );
};

export default Card;