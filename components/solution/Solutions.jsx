import React from 'react'
import SoluCards from './SoluCards'
import dev1 from '../../assets/dev1.png'
import dev2 from '../../assets/dev2.png'
import dev3 from '../../assets/dev3.png'
import dev4 from '../../assets/dev4.png'
import dev5 from '../../assets/dev5.png'
import dev6 from '../../assets/dev6.png'

const Solutions = () => {
  return (
    <div className='relative mt-32 px-6 max-w-[1600px] mx-auto overflow-hidden'>
      
      {/* Background Decorator - Թեթև շեշտադրում */}
      <div className='absolute -top-24 -left-24 w-96 h-96 bg-zinc-100 rounded-full blur-[120px] -z-10'></div>

      <div className='flex flex-col gap-4 items-center mb-20 text-center'>
        <h6 className='text-xs uppercase tracking-[0.4em] text-[#FFB600] font-black italic'>
          Your Success, Our Mission
        </h6>
        <h2 className='text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] uppercase tracking-tighter text-zinc-900 lg:max-w-4xl'>
          Թվային լուծումներ, որոնք <br /> 
          <span className='text-zinc-300'>կփոխեն Ձեր բիզնեսը</span>
        </h2>
        <div className='flex gap-2 mt-4'>
            <div className='w-12 h-1.5 bg-[#FFB600] rounded-full'></div>
            <div className='w-4 h-1.5 bg-zinc-200 rounded-full'></div>
        </div>
      </div> 

      {/* Grid Layout - Մաքուր և հավասար */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-x-12 lg:gap-y-16'>
        
        <SoluCards 
          icon={dev2} 
          head='Web Development' 
          para='Ժամանակակից, արագ և SEO-օպտիմալացված կայքերի ստեղծում՝ օգտագործելով React և Node.js տեխնոլոգիաները:'
        />

        <SoluCards 
          icon={dev1} 
          head='Mobile Solutions' 
          para='Բարձրակարգ iOS և Android հավելվածների մշակում (Flutter/React Native), որոնք ապահովում են անխափան աշխատանք:'
        />

        <SoluCards 
          icon={dev6} 
          head='Marketing & Target' 
          para='Պրոֆեսիոնալ Facebook/Instagram տարգետավորված գովազդ և ռազմավարական մարքեթինգ՝ վաճառքների աճի համար:'
        />

        <SoluCards 
          icon={dev4} 
          head='SMM Management' 
          para='Սոցիալական էջերի լիարժեք կառավարում, կոնտենտ պլանի մշակում և բրենդի ճանաչելիության բարձրացում:'
        />

        <SoluCards 
          icon={dev5} 
          head='Creative Design' 
          para='Logo, Branding և Motion Graphics: Մենք ստեղծում ենք վիզուալներ, որոնք ստիպում են Ձեր բրենդին առանձնանալ:'
        />

        <SoluCards 
          icon={dev3} 
          head='Blockchain / Web3' 
          para='Smart contracts, dApps և Blockchain լուծումներ այն բիզնեսների համար, որոնք ձգտում են դեպի ապագայի տեխնոլոգիաներ:'
        />

      </div>

      {/* Footer-ի նման փոքրիկ CTA (Call to action) */}
      <div className='mt-24 flex flex-col items-center p-12 bg-zinc-50 rounded-[3rem] border border-dashed border-zinc-200'>
          <h4 className='text-xl font-bold text-zinc-800 mb-4'>Ունե՞ք այլ գաղափար կամ հատուկ պահանջ։</h4>
          <button className='bg-zinc-900 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-[#FFB600] hover:text-black transition-all duration-500 shadow-xl'>
            Քննարկել նախագիծը
          </button>
      </div>
    </div>
  )
}

export default Solutions