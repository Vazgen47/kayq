import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    let hello = useRef();
    let slide = useRef();
    let text = useRef();
    
    useEffect(() => {
        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: slide.current,
                start: "top top", // Ավելի սահուն սկիզբ
                toggleActions: "play reverse play reverse",
            },
        });
        
        tl.to(slide.current, {
            left: '50%',
            x: '-50%',
            duration: 0.8,
            ease: "power4.out"
        }, 'a')
        
        tl.to(hello.current, {
            right: window.innerWidth < 640 ? '5%' : '0%', // Մի փոքր շտկեցի դիրքը
            duration: 0.8,
            ease: "power4.out"
        }, 'a')
        
        tl.to(text.current, {
            opacity: 1,
            x: 0, // Ավելի կոկիկ անիմացիա
            duration: 0.8,
            ease: "power4.out"
        }, 'a')
    }, []);

    return (
        <div className="h-[100vh] w-[100vw] relative overflow-hidden bg-white">
            <div 
                className="h-[100vh] w-[100vw] bg-[#FFB600] absolute top-0 flex justify-between items-center p-8 lg:p-18 shadow-2xl" 
                ref={slide}
                style={{ left: '-100%' }} // Սկզբնական դիրքը ավելի հեռու
            >
                {/* Text Content */}
                <div className="w-[90%] absolute bottom-20 opacity-0 sm:w-[55%] sm:top-[50%] sm:-translate-y-[50%] lg:flex lg:flex-col lg:w-[45%] lg:justify-center z-10" ref={text}>
                    <div className="mini-head flex items-center gap-2 mb-4">
                        <i className="ri-flashlight-fill text-white text-2xl lg:text-3xl"></i>
                        <h3 className="text-[5vw] sm:text-[1.4rem] lg:text-[1.7rem] text-white font-medium uppercase tracking-widest">
                            Established 2018
                        </h3>
                    </div>
                    <div className="head-para">
                        <h1 className="font-bold tracking-tight text-[9vw] sm:text-[2.8rem] leading-[1.1] lg:text-[3.5rem] xl:text-[4rem] text-zinc-900">
                            Mkheyan Engineering: <span className="text-white">Digital Excellence.</span>
                        </h1>
                        <p className="text-zinc-800 text-[4.5vw] sm:text-[1.1rem] leading-relaxed lg:text-[1.3rem] xl:text-[1.5rem] mt-6 font-medium">
                            Մենք ստեղծում ենք բարձրակարգ վեբ և մոբայլ լուծումներ, իրականացնում թիրախային մարքեթինգ և դիզայն, որոնք ապահովում են ձեր բիզնեսի անկասելի աճը։
                        </p>
                        
                        {/* CTA Button in Hero */}
                        <button className="mt-8 px-8 py-3 bg-zinc-900 text-white rounded-full font-bold text-lg hover:bg-white hover:text-zinc-900 transition-all duration-300 shadow-lg">
                            Սկսել Նախագիծը
                        </button>
                    </div>
                </div>
                
                {/* Large "Hello" Decoration */}
                <div className="hello w-[50%] absolute right-[-25%] top-[5%] sm:top-[50%] sm:-translate-y-[50%] sm:flex sm:flex-col sm:w-fit opacity-20 sm:opacity-100" ref={hello}>
                    <h1 className="text-[30vw] font-black uppercase leading-none sm:text-[10rem] lg:text-[12rem] xl:text-[14rem] text-white">he</h1>
                    <div className="h-fit w-fit flex mt-[-20px] lg:mt-[-40px] gap-2">
                        <h1 className="text-[30vw] font-black uppercase leading-none sm:text-[10rem] lg:text-[12rem] xl:text-[14rem] text-white">llo</h1>
                        <div className="w-[6vw] h-[6vw] self-end rounded-full bg-zinc-900 mb-[10px] sm:w-[2.5rem] sm:h-[2.5rem] lg:w-[3rem] lg:h-[3rem]"></div>
                    </div>
                </div>
                
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                    <span className="text-white text-xs uppercase tracking-widest font-bold">Scroll</span>
                    <i className="ri-arrow-down-double-line text-white text-2xl"></i>
                </div>
            </div>
        </div>
    );
};

export default Hero;