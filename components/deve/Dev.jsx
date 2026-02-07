import React, { useState } from "react";
import DevItems from "./DevItems";


// Mobile icons
import mob1 from "../../assets/mob1.png";
import mob2 from "../../assets/mob2.png";
import mob3 from "../../assets/mob3.png";
import mob4 from "../../assets/mob4.png";
import mob5 from "../../assets/mob5.png";
import mob6 from "../../assets/mob6.png";
import mob7 from "../../assets/mob7.png";
import mob8 from "../../assets/mob8.png";
import mob9 from "../../assets/mob9.png";
import mob10 from "../../assets/mob10.png";
import mob11 from "../../assets/mob11.png";

// front end icons
import front1 from "../../assets/front1.png";
import front2 from "../../assets/front2.png";
import front3 from "../../assets/front3.png";
import front4 from "../../assets/front4.png";
import front5 from "../../assets/front5.png";
import front6 from "../../assets/front6.png";

// Database icons
import data1 from "../../assets/data1.png";
import data2 from "../../assets/data2.png";
import data3 from "../../assets/data3.png";
import data4 from "../../assets/data4.png";
import data5 from "../../assets/data5.png";
import data6 from "../../assets/data6.png";
import data7 from "../../assets/data7.png";
import data8 from "../../assets/data8.png";
import data9 from "../../assets/data9.png";

// Backend Icons
import back from "../../assets/back.png";
import back1 from "../../assets/back1.png";
import back2 from "../../assets/back2.png";
import back4 from "../../assets/back4.png";
import back5 from "../../assets/back5.png";
import back6 from "../../assets/back6.png";

// CMS icons
import cms1 from "../../assets/cms1.png";
import cms2 from "../../assets/cms2.png";
import cms3 from "../../assets/cms3.png";
import cms4 from "../../assets/cms4.png";
import cms5 from "../../assets/cms5.png";

// DevOps Icons
import ops1 from "../../assets/ops1.png";
import ops2 from "../../assets/ops2.png";
import ops3 from "../../assets/ops3.png";
import ops4 from "../../assets/ops4.png";
import ops5 from "../../assets/ops5.png";

const Dev = () => {
  const [activeTab, setActiveTab] = useState("Mobile");

  const tabs = [
    "Mobile", "Front End", "Database", "BackEnd", "CMS", "Infra & DevOps"
  ];

  return (
    <div className="mt-32 items-center flex flex-col max-w-[1600px] mx-auto px-6">
      <div className="text-center mb-16">
        <h6 className="uppercase text-[#FFB600] font-black tracking-[0.3em] text-xs mb-3">Our Tech Stack</h6>
        <h2 className="uppercase text-3xl md:text-5xl font-black text-zinc-900 leading-tight">
          Լուծումներ ցանկացած <br /> <span className="text-zinc-400">հարթակի համար</span>
        </h2>
      </div>

      {/* Modern Tab System */}
      <div className="w-full flex justify-center mb-12">
        <div className="flex flex-wrap gap-3 md:gap-4 justify-center bg-zinc-100 p-2 rounded-2xl md:rounded-full">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl md:rounded-full font-bold uppercase text-xs md:text-sm tracking-tighter transition-all duration-500 
                ${activeTab === tab 
                  ? "bg-zinc-900 text-[#FFB600] shadow-xl scale-105" 
                  : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200"}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Icons Grid with Animation Wrapper */}
      <div className="min-h-[350px] w-full py-10 px-4 bg-white rounded-[3rem] border border-zinc-100 shadow-sm transition-all duration-500">
        <div className="flex flex-wrap gap-8 md:gap-14 justify-center max-w-[1100px] mx-auto animate-in fade-in zoom-in duration-500">
          {activeTab === "Mobile" && (
            <>
              <DevItems icons={mob1} name="Android" />
              <DevItems icons={mob2} name="iOS" />
              <DevItems icons={mob3} name="React Native" />
              <DevItems icons={mob4} name="Flutter" />
              <DevItems icons={mob5} name="Ionic" />
              <DevItems icons={mob6} name="Kotlin" />
              <DevItems icons={mob7} name="Swift" />
            </>
          )}
          {activeTab === "Front End" && (
            <>
              <DevItems icons={front1} name="Angular" />
              <DevItems icons={front2} name="React.js" />
              <DevItems icons={front3} name="TypeScript" />
              <DevItems icons={front4} name="Vue.js" />
              <DevItems icons={front6} name="HTML5" />
            </>
          )}
          {activeTab === "Database" && (
            <>
              <DevItems icons={data1} name="MongoDB" />
              <DevItems icons={data2} name="MySQL" />
              <DevItems icons={data4} name="Firebase" />
              <DevItems icons={data8} name="PostgreSQL" />
              <DevItems icons={data9} name="Redis" />
            </>
          )}
          {activeTab === "BackEnd" && (
            <>
              <DevItems icons={back} name="PHP" />
              <DevItems icons={back1} name="Java" />
              <DevItems icons={back4} name="Node.js" />
              <DevItems icons={back6} name="Python" />
            </>
          )}
          {activeTab === "CMS" && (
            <>
              <DevItems icons={cms1} name="WordPress" />
              <DevItems icons={cms5} name="Shopify" />
              <DevItems icons={cms4} name="Magento" />
            </>
          )}
          {activeTab === "Infra & DevOps" && (
            <>
              <DevItems icons={ops1} name="AWS" />
              <DevItems icons={ops2} name="Google Cloud" />
              <DevItems icons={ops4} name="Jenkins" />
              <DevItems icons={ops3} name="Gradle" />
              <DevItems icons={ops5} name="Appium" />
            </>
          )}
        </div>
      </div>

      {/* Improved Stats Section */}
      <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 w-full bg-zinc-900 p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB600] opacity-5 blur-[100px] -mr-32 -mt-32"></div>

        <div className="flex flex-col items-center text-center border-r border-white/10 last:border-0">
          <h1 className="text-4xl md:text-6xl font-black text-white">50+</h1>
          <h6 className="text-[#FFB600] font-bold uppercase tracking-widest text-[10px] md:text-xs mt-3">Ինժեներներ</h6>
        </div>
        <div className="flex flex-col items-center text-center border-r border-white/10 last:border-0 lg:border-r">
          <h1 className="text-4xl md:text-6xl font-black text-white">300+</h1>
          <h6 className="text-[#FFB600] font-bold uppercase tracking-widest text-[10px] md:text-xs mt-3">Նախագծեր</h6>
        </div>
        <div className="flex flex-col items-center text-center border-r border-white/10 last:border-0">
          <h1 className="text-4xl md:text-6xl font-black text-white">600+</h1>
          <h6 className="text-[#FFB600] font-bold uppercase tracking-widest text-[10px] md:text-xs mt-3">Հաճախորդներ</h6>
        </div>
        <div className="flex justify-center items-center col-span-2 lg:col-span-1">
          <button className="w-full bg-[#FFB600] hover:bg-white text-black py-5 px-8 rounded-2xl font-black transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl shadow-[#FFB600]/20">
          <a href="/contact">ՍԿՍԵԼ ՀԻՄԱ</a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dev;