import React, { useMemo } from 'react'
import Header from '../../Header'
import Footer from '../../components/footer/Footer'
import { useBlogData } from '../../context/Context' 
import { useParams, NavLink } from 'react-router-dom'

const Blogs = () => {
  const rawData = useBlogData();
  const { name } = useParams();

  // Ապահովում ենք, որ տվյալները միշտ զանգված լինեն
  const blogData = useMemo(() => (Array.isArray(rawData) ? rawData : []), [rawData]);

  const finalData = useMemo(() => {
    if (!blogData.length || !name) return null;
    return blogData.find((b) => {
      const formattedContextName = b.name.trim().toLowerCase().replace(/\s+/g, '-');
      const formattedUrlName = name.trim().toLowerCase().replace(/\s+/g, '-');
      return formattedContextName === formattedUrlName;
    });
  }, [blogData, name]);

  return (
    <div className='relative w-full min-h-screen flex flex-col bg-white'>
      <Header />

      <main className='flex-grow mt-24 md:mt-32 px-4 md:px-9 lg:px-20 max-w-[1200px] mx-auto pb-20 w-full'>
        {finalData ? (
          <article className='animate-in fade-in duration-700'>
            {/* Կատեգորիա */}
            <div className='mb-6 flex justify-center'>
               <span className='bg-[#FFB600]/10 text-[#FFB600] px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest'>
                 IT Նորություններ
               </span>
            </div>

            {/* Title */}
            <h1 className='text-3xl md:text-6xl font-black text-zinc-900 leading-[1.1] text-center mb-10'>
              {finalData.name}
            </h1>
            
            {/* Main Image */}
            <div className='w-full mb-12'>
              <img 
                src={finalData.img} 
                alt={finalData.name} 
                className='w-full rounded-[2.5rem] shadow-2xl object-cover max-h-[600px] border-8 border-zinc-50' 
              />
            </div>

            {/* Content Section */}
            <div className='max-w-[800px] mx-auto'>
                <div className='flex items-center gap-4 mb-8 pb-8 border-b border-zinc-100'>
                    <div className='w-12 h-12 bg-[#FFB600] rounded-full flex items-center justify-center text-xl font-bold text-black'>M</div>
                    <div>
                        <p className='font-bold text-zinc-900'>Mkheyan Engineering</p>
                        <p className='text-sm text-zinc-400'>Փետրվար 3, 2026 • 5 րոպե ընթերցանություն</p>
                    </div>
                </div>

                <div className='text-lg md:text-xl text-zinc-700 leading-[1.8] whitespace-pre-line text-justify font-serif'>
                  {finalData.content}
                </div>

                {/* Telegram CTA Section */}
                <div className='mt-20 p-10 bg-zinc-900 text-white rounded-[3rem] flex flex-col items-center text-center gap-8 shadow-2xl relative overflow-hidden'>
                  <div className='absolute top-0 right-0 w-32 h-32 bg-[#FFB600] opacity-10 rounded-full -mr-10 -mt-10'></div>
                  
                  <div className='relative z-10'>
                    <h3 className='text-3xl md:text-4xl font-black mb-4'><a href="https://t.me/@MkheyanEngineering" target="_blank" rel="noopener noreferrer">Իմացեք Ավելին</a></h3>
                    <p className='text-zinc-400 text-lg max-w-[500px] mb-8'>
                      Միացեք մեր Telegram ալիքին՝ ամենաթարմ նորություններին և նախագծերին առաջինը ծանոթանալու համար։
                    </p>

                    
                  </div>
                </div>
            </div>
          </article>
        ) : (
          /* Error 404 State */
          <div className='h-[70vh] w-full flex flex-col justify-center items-center text-center gap-8'>
            <span className='text-[10rem] font-black text-zinc-100 leading-none'>404</span>
            <div className='-mt-12'>
                <h2 className='text-3xl font-bold text-zinc-800 mb-4'>Էջը չգտնվեց</h2>
                <p className='text-zinc-500 mb-8'>Հնարավոր է՝ հղումը սխալ է կամ բլոգը հեռացվել է:</p>
                <NavLink to="/" className="inline-block bg-[#FFB600] text-black px-10 py-4 rounded-2xl font-black hover:bg-zinc-900 hover:text-white transition-all shadow-lg">
                   ԳԼԽԱՎՈՐ ԷՋ
                </NavLink>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Blogs;