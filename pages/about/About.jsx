import React from "react";
import Header from "../../Header";
import MiniBox from "./aboutComponents/MiniBox";
import about1 from "./aboutAssets/about1.png";
import about2 from "./aboutAssets/about2.png";
import about3 from "./aboutAssets/about3.png";
import ParaBox from "./aboutComponents/ParaBox";
import MiniCard from "./aboutComponents/MiniCard";
import award1 from './aboutAssets/award1.png'
import award2 from './aboutAssets/award2.png'
import award3 from './aboutAssets/award3.png'
import FormPage from "../../components/form/FormPage";
import Footer from "../../components/footer/Footer";

const About = () => {
  return (
    <div className="mx-auto translate-x-[-50%] absolute left-[50%] w-screen max-w-[1600px]">
      <Header />

      <div className="w-full">
        {/* Main Title */}
        <div className="w-full px-8 lg:px-20 text-center mt-8">
          <h1 className="text-[1.8rem] lg:text-[2.5rem] leading-tight font-semibold">Ծրագրային ապահովման մշակման լիարժեք ծառայություններ</h1>
          <p className="text-md mt-4 text-gray-600 max-w-3xl mx-auto">
            Մեր հաճախորդներին բարձրակարգ լուծումներ մատուցելու համար մենք ձևավորել ենք փորձառու ծրագրավորողների, դիզայներների և մարքեթոլոգների ուժեղ թիմ:
          </p>
        </div>

        {/* Expectation Section */}
        <div className="bg-zinc-100 w-full flex px-8 lg:px-20 mt-11 lg:mt-17 flex-col justify-center py-12 items-center lg:py-25">
          <h1 className="text-[1.8rem] leading-none font-semibold text-center">Ինչ ակնկալել Mkheyan Engineering թիմից</h1>
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:gap-10 lg:mt-15">
            <MiniBox
              icon={about1}
              head="Օպտիմալացված գործընթացներ"
              para="Մենք ապահովում ենք աշխատանքի բարձր որակ՝ ավտոմատացնելով մշակման փուլերը և երաշխավորելով արդյունավետ վերջնարդյունք:"
            />
            <MiniBox
              icon={about2}
              head="Տաղանդավոր մասնագետներ"
              para="Մենք ներդրում ենք անում լավագույն մասնագետների մեջ՝ ապահովելով շարունակական զարգացում և նորարարական մոտեցումներ յուրաքանչյուր նախագծում:"
            />
            <MiniBox
              icon={about3}
              head="Փորձարկված տեխնոլոգիաներ"
              para="Մեր լուծումները անվտանգ են, հեշտ սպասարկվող և էֆեկտիվ: Մենք օգտագործում ենք միայն ժամանակակից և հուսալի տեխնոլոգիական stack:"
            />
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="flex flex-col px-8 gap-6 mt-10 py-8 lg:px-20 lg:flex-row lg:gap-14">
          <ParaBox 
            head='Մեր Տեսլականը' 
            para='Դառնալ համաշխարհային առաջատար տեղեկատվական տեխնոլոգիաների ոլորտում՝ մատուցելով նորարարական վեբ դիզայնի, մոբայլ հավելվածների և թվային մարքեթինգի ծառայություններ, որոնք կզարգացնեն մեր հաճախորդների բիզնեսը:'
          />
          <ParaBox 
            head='Մեր Առաքելությունը' 
            para='Մենք ստեղծում ենք շահութաբեր և հեշտ օգտագործվող հավելվածներ բոլոր տեսակի բիզնեսների համար: Մենք աշխատում ենք լավագույն iOS, Android և Web մասնագետների հետ՝ Ձեր նախագիծը բարձր որակով իրականացնելու համար:'
          />
        </div>

        {/* Cards Section */}
        <div className="bg-zinc-100 mt-10 py-10 px-8 lg:px-20 flex flex-col gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col text-center items-center gap-5 lg:w-[50%] lg:text-start lg:items-start">
            <h2 className="text-[1.7rem] font-semibold leading-9">Համաշխարհային մակարդակի փորձի ստեղծում և թվային լուծումների մատուցում</h2>
            <p className="text-[0.95rem]">Mkheyan Engineering-ի հետ համագործակցությունը երկարաժամկետ դրական ազդեցություն է ունենում բիզնեսի նորարարության և արագ զարգացման վրա:</p>

            <button className='group cursor-pointer relative z-[0] mt-4 w-fit px-6 py-3 uppercase text-white font-bold text-md overflow-hidden before:content-[""] before:absolute before:h-full before:w-[55%] before:top-0 before:left-0 before:bg-[#01345B] before:z-[-1] before:transition-all before:duration-300 hover:before:w-[100%]'>
              <span className="relative z-[2]">Եկեք</span>
              <span className="relative z-10 ml-1 group-hover:text-white text-black transition-colors duration-300">
                խոսենք
              </span>
            </button>
          </div>
          <div className="flex flex-col gap-4 lg:w-[50%]">
            <MiniCard head='Ռեսպոնսիվ Դիզայն' no='01' para='Մենք մշակում ենք կայքեր, որոնք իդեալական տեսք ունեն բոլոր տեսակի էկրանների վրա:'/>
            <MiniCard head='Հեշտ Կառավարում' no='02' para='Մեր համակարգերը թույլ են տալիս հաճախորդներին հեշտությամբ հարմարեցնել իրենց պահանջները:'/>
            <MiniCard head='Բարձր Արդյունավետություն' no='03' para='Արագագործությունը մեր նախագծերի հիմնական նախապայմանն է հաճախորդների գոհունակության համար:'/>
          </div>
        </div>

        {/* Awards & Stats Section */}
        <div className="px-8 lg:px-20 mt-10 lg:flex lg:items-center">
          <div className="flex flex-col gap-7 text-center lg:w-[70%]">
            <h1 className="text-[1.85rem] font-semibold lg:text-[2.5rem] lg:whitespace-nowrap">Միջազգային Ճանաչում</h1>
            <div className="flex flex-row-reverse justify-center gap-5">          
              <img className="w-18 transform grayscale hover:grayscale-0 hover:scale-125 transition-all duration-400 cursor-pointer" src={award1} alt="Award"/>
              <img className="w-18 transform grayscale hover:grayscale-0 hover:scale-125 transition-all duration-400 cursor-pointer" src={award2} alt="Award"/>
              <img className="w-18 transform grayscale hover:grayscale-0 hover:scale-125 transition-all duration-400 cursor-pointer" src={award3} alt="Award"/>
            </div>
          </div>
          
          <div className="mt-18 flex flex-col justify-center lg:w-full gap-10 md:flex-row md:gap-30 lg:gap-12 lg:w-[30%]">
            <div className="flex flex-col gap-15 md:justify-between">
              <div className="flex flex-col items-center">
                <h1 className="text-[3.2rem] font-semibold">50+</h1>
                <h6 className="text-lg lg:text-xl">Մասնագետներ</h6>
              </div>
              <div className="flex flex-col items-center">
                <h1 className="text-[3.2rem] font-semibold">200+</h1>
                <h6 className="text-lg lg:text-xl text-center">Հաջողված Նախագծեր</h6>
              </div>
            </div>
            <div className="flex flex-col gap-15 md:justify-between items-center">
              <div className="flex flex-col items-center">
                <h1 className="text-[3.2rem] font-semibold">150+</h1>
                <h6 className="text-lg lg:text-xl">Գոհ Հաճախորդներ</h6>
              </div>
              <div className="bg-black w-fit px-6 py-7 text-center -skew-x-12 hover:skew-x-12 hover:bg-[#01345B] transition-all duration-300 group lg:items-center lg:flex cursor-pointer">
                <h2 className="text-white text-2xl lg:text-[1.8rem] skew-x-12 group-hover:-skew-x-12 transition-all duration-300">Ոգեշնչված Մեր Տեսլականով</h2>
              </div>
            </div>
          </div>
        </div>

        <FormPage />
        <Footer />
      </div>
    </div>
  );
};

export default About;