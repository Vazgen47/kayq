import React, { useState } from "react";
import { gsap } from 'gsap';
import dotBack from '../../assets/formBack.png';

const FormPage = () => {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Ուղարկվում է...");
    const formData = new FormData(event.target);
    formData.append("access_key", "9faddccf-b22b-4ec1-9606-07ae2a3fb87f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setStatus("success");
      setResult("Հարցումը հաջողությամբ ուղարկվեց։ Մենք կապ կհաստատենք Ձեզ հետ։");
      event.target.reset();
      gsap.from(".status-msg", { y: 10, opacity: 0, duration: 0.4 });
    } else {
      setStatus("error");
      setResult("Ինչ-որ բան սխալ գնաց։ Փորձեք կրկին։");
    }
  };

  return (
    <section className="relative w-full max-w-[1500px] mx-auto mt-24 px-4 pb-20">
      <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-[2.5rem] overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.05)] border border-zinc-100">
        
        {/* --- ՁԱԽ ՄԱՍ (Info) --- */}
        <div className="lg:w-[40%] bg-zinc-900 p-8 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB600] opacity-10 blur-[100px] -mr-32 -mt-32"></div>
          
          <div className="relative z-10">
            <h6 className="text-[#FFB600] font-black uppercase tracking-[0.3em] mb-6 text-sm">Contact</h6>
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-[0.9] tracking-tighter">
              Սկսենք <br /> <span className="text-zinc-500">Ձեր</span> <br /> նախագիծը
            </h2>
            <p className="mt-8 text-zinc-400 text-lg max-w-xs font-medium leading-relaxed">
              Գրեք մեզ, և մեր թիմը կօգնի Ձեզ թվային աշխարհում ստեղծել անմոռանալի հետք։
            </p>
          </div>

          <div className="relative z-10 mt-12 space-y-6">
            <ContactLink icon="ri-mail-send-line" label="Էլ. Փոստ" value="programmer.2010.06@gmail.com" />
            <ContactLink icon="ri-telegram-line" label="Telegram" value="@MkheyanEngineering" />
            <ContactLink icon="ri-instagram-line" label="Instagram" value="mkheyan_engineering" />
            <ContactLink icon="ri-tiktok-line" label="TikTok" value="mkheyan_engineering" />
          </div>

          <img className="absolute bottom-[-20px] left-[-20px] opacity-5 w-48" src={dotBack} alt="" />
        </div>

        {/* --- ԱՋ ՄԱՍ (Form) --- */}
        <div className="lg:w-[60%] p-8 md:p-14 bg-white">
          <form onSubmit={onSubmit} className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              <CustomInput name="name" label="Ձեր Անունը" type="text" required />
              <CustomInput name="email" label="Էլ. Փոստ" type="email" required />
              <CustomInput name="phone" label="Հեռախոս" type="tel" />
              
              {/* Select Field */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-black text-zinc-400 tracking-widest">Ծառայությունը</label>
                <select 
                  name="service" 
                  className="w-full border-b-2 border-zinc-100 py-3 outline-none focus:border-[#FFB600] transition-all bg-transparent font-bold text-zinc-800 appearance-none cursor-pointer"
                >
                  <option value="">Ընտրել...</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Apps">Mobile Apps</option>
                  <option value="SMM">SMM Management</option>
                  <option value="Graphic Design">Graphic Design</option>
                  <option value="DevOps">DevOps</option>
                  <option value="Marketing">Marketing / ADS</option>
                  <option value="Followers">Հետևորդների ավելացում</option>
                  <option value="Consulting">Ոլորտային խորհրդատվություն</option>
                  <option value="Redesign">Կայքերի ռեդիզայն</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <label className="text-xs uppercase font-black text-zinc-400 tracking-widest">Ձեր Հաղորդագրությունը</label>
              <textarea 
                name="message" 
                required 
                rows="3" 
                className="w-full border-b-2 border-zinc-100 py-3 outline-none focus:border-[#FFB600] transition-all bg-transparent font-bold text-zinc-800 resize-none"
                placeholder="Ինչո՞վ կարող ենք օգնել..."
              ></textarea>
            </div>

            <div className="flex flex-col items-start gap-6 mt-6">
              <button 
                type="submit" 
                className="group relative flex items-center gap-4 bg-zinc-900 text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] overflow-hidden hover:bg-[#FFB600] hover:text-black transition-all duration-500 shadow-xl active:scale-95"
              >
                <span className="relative z-10">Ուղարկել հարցումը</span>
                <i className="ri-arrow-right-up-line text-lg relative z-10 group-hover:rotate-45 transition-transform duration-500"></i>
              </button>

              {result && (
                <div className={`status-msg w-full p-4 rounded-2xl font-bold text-sm ${status === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  {status === 'success' ? <i className="ri-checkbox-circle-fill mr-2"></i> : <i className="ri-error-warning-fill mr-2"></i>}
                  {result}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

// Օգնող կոմպոնենտներ կոդը մաքուր պահելու համար
const ContactLink = ({ icon, label, value }) => (
  <div className="flex items-center gap-5 group cursor-pointer">
    <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-[#FFB600] group-hover:rotate-[-10deg] transition-all duration-500">
      <i className={`${icon} text-xl group-hover:text-black transition-all`}></i>
    </div>
    <div>
      <p className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.1em] mb-0.5">{label}</p>
      <p className="font-bold text-zinc-200 group-hover:text-white transition-colors">{value}</p>
    </div>
  </div>
);

const CustomInput = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-xs uppercase font-black text-zinc-400 tracking-widest">{label}</label>
    <input 
      {...props} 
      className="w-full border-b-2 border-zinc-100 py-3 outline-none focus:border-[#FFB600] transition-all bg-transparent font-bold text-zinc-800 placeholder:text-zinc-200" 
    />
  </div>
);

export default FormPage;