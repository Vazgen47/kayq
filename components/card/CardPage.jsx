import React from 'react'
import Card from './Card'
import card1 from '../../assets/card1.png'
import card2 from '../../assets/card2.png'
import card3 from '../../assets/card3.png'
import card4 from '../../assets/card4.png'
import card5 from '../../assets/card5.png'
import card6 from '../../assets/card6.png'

const CardPage = () => {
  // Տվյալների զանգված՝ կոդը ավելի մաքուր պահելու համար
  const expertiseData = [
    {
      id: 1,
      icon: card1,
      head: 'Առողջապահություն',
      para: 'Թվային լուծումներ պացիենտների խնամքի, մարզումների գրաֆիկի և առողջության վերահսկման համար։'
    },
    {
      id: 2,
      icon: card2,
      head: 'Անշարժ Գույք',
      para: 'Գույքի ցուցադրման, համեմատման և անվտանգ առքուվաճառքի միասնական թվային հարթակներ։'
    },
    {
      id: 3,
      icon: card3,
      head: 'Ռիթեյլ և E-Commerce',
      para: 'Վաճառքների աճի խթանում և բրենդի հզորացում՝ օգտագործելով ժամանակակից էլեկտրոնային առևտրի գործիքները։'
    },
    {
      id: 4,
      icon: card4,
      head: 'Ավտոմոբիլային',
      para: 'Խելացի շարժունակության ծառայություններ և կապակցված համակարգեր՝ բիզնեսի հաջողությունն ապահովելու համար։'
    },
    {
      id: 5,
      icon: card5,
      head: 'Կրթություն',
      para: 'E-learning համակարգեր և թվային լուծումներ, որոնք կրթական պրոցեսը դարձնում են ինտերակտիվ և հասանելի։'
    },
    {
      id: 6,
      icon: card6,
      head: 'Ժամանց',
      para: 'Live streaming, սոցիալական ցանցեր և չատեր՝ միավորված մեկ բարձրակարգ ժամանցային հարթակում։'
    }
  ];

  return (
    <div className='mt-32 max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 mb-20'>
      {/* Header Section */}
      <div className='text-center flex flex-col items-center gap-4'>
        <h6 className='text-[#FFB600] font-bold tracking-[0.3em] uppercase text-sm'>Expertise</h6>
        <h2 className='uppercase text-2xl md:text-4xl font-black lg:text-5xl text-zinc-900 leading-tight'>
          Ոլորտներ, որոնց համար <span className="text-[#FFB600]">ստեղծում ենք</span> արժեք
        </h2>
        <p className='text-zinc-500 text-md md:text-lg max-w-[50rem] leading-relaxed'>
          Մենք աշխատում ենք ամենատարբեր սեկտորների հետ՝ լուծելով բարդ բիզնես խնդիրներ և մատուցելով թվային լուծումներ, որոնք հիացնում են վերջնական սպառողին։
        </p>
        <div className='w-24 h-1.5 bg-[#FFB600] rounded-full mt-4'></div>
      </div>

      {/* Cards Grid */}
      <div className='grid gap-8 justify-items-center sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16'>
        {expertiseData.map((item) => (
          <Card 
            key={item.id}
            icon={item.icon} 
            head={item.head} 
            para={item.para} 
          />
        ))}
      </div>
    </div>
  )
}

export default CardPage;