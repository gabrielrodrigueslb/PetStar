import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-8 pb-16 lg:py-32 overflow-hidden bg-white">
      
      {/* Decorative Blobs (Background) */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none z-0">
         {/* Big Orange Blob Right */}
         <div className="absolute top-[-10%] right-[-20%] lg:right-[-10%] w-[300px] h-[300px] lg:w-[800px] lg:h-[800px] bg-primary-500 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] opacity-90 lg:opacity-100 mix-blend-multiply filter blur-sm lg:blur-0 animate-pulse" style={{animationDuration: '8s'}}></div>
         
         {/* Small Orange Blob Top Left - Hidden on mobile to clean up view */}
         <div className="hidden lg:block absolute top-[10%] left-[10%] w-32 h-32 bg-primary-500 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%]"></div>
         
         {/* Small Orange Blob Bottom Center - Adjusted for mobile */}
         <div className="absolute bottom-[2%] -left-[10%] lg:left-[30%] w-32 lg:w-48 h-32 bg-primary-500 rounded-[50%_50%_40%_60%_/_60%_40%_50%_50%] opacity-50 lg:opacity-100"></div>
         
         {/* Faint Outline Blob for texture */}
         <div className="absolute top-[30%] right-[30%] w-64 h-64 border-2 border-primary-200 rounded-full opacity-30"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          
          {/* Left Content */}
          <div className="lg:w-1/2 lg:pr-12 mb-12 lg:mb-0 text-center lg:text-left pt-4 lg:pt-0">
            <span className="text-gray-900 font-bold tracking-wide uppercase text-xs lg:text-sm mb-4 inline-block reveal relative">
              Pet Shop Premium
              <div className='h-1 w-full absolute bg-[#ff8c00]'></div>
            </span>
            
            <h1 className="font-display text-4xl lg:text-7xl font-bold text-black leading-[1.1] mb-6 reveal delay-100">
              Um Pet Shop completo com <br className="hidden lg:block" />
              tudo que você <span className="relative inline-block">precisa
                {/* Underline decorative */}
                <svg className="absolute w-full h-2 lg:h-3 -bottom-1 left-0 text-primary-500 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-gray-500 text-base lg:text-lg mb-8 lg:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed reveal delay-200">
              Estética animal de alto padrão, veterinários especialistas e produtos selecionados. Tudo pensado para o bem-estar do seu melhor amigo.
            </p>
            
            <div className="flex justify-center lg:justify-start gap-4 reveal delay-300">
              <a 
                href="https://wa.me/5511999999999"
                className="bg-black text-white px-8 lg:px-10 py-3 lg:py-4 rounded-xl font-bold text-base lg:text-lg hover:bg-gray-800 hover:scale-105 transition-all shadow-xl"
              >
                Agendar Agora
              </a>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="lg:w-1/2 relative w-full h-[350px] lg:h-[500px] flex items-end justify-center mt-4 lg:mt-0 reveal delay-400">
             
             {/* Main Animal Group */}
             <div className="relative w-full h-full flex items-end justify-center">
                
                {/* Golden Retriever (Main) */}
                <div className="absolute bottom-0 right-[5%] lg:right-10 w-[240px] lg:w-[450px] h-auto lg:h-[450px] z-10">
                   <img 
                      src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=662&auto=format&fit=crop" 
                      alt="Golden Retriever" 
                      className="w-full h-full object-cover object-top rounded-t-full drop-shadow-2xl"
                      style={{ 
                        maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                        clipPath: 'ellipse(70% 90% at 50% 100%)'
                      }}
                   />
                </div>

                {/* Small White Dog with Hat (Left) */}
                <div className="absolute bottom-0 left-[5%] lg:left-10 w-[140px] lg:w-[200px] h-[180px] lg:h-[250px] z-20 transform -translate-x-2 lg:translate-x-0">
                   <div className="relative w-full h-full">
                     <img 
                        src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=694&auto=format&fit=crop" 
                        alt="Cachorrinho Branco" 
                        className="w-full h-full object-cover rounded-3xl border-4 border-white shadow-2xl"
                     />
                     {/* Hat Decoration */}
                     <div className="absolute -top-3 lg:-top-4 left-1/2 transform -translate-x-1/2 bg-yellow-200 w-16 lg:w-24 h-6 lg:h-8 rounded-t-full border-b-4 border-yellow-400"></div>
                   </div>
                </div>

                {/* Hamster (Bottom Right) */}
                 <div className="absolute bottom-4 lg:bottom-10 right-[25%] w-16 h-16 lg:w-24 lg:h-24 z-30">
                   <img 
                      src="https://images.unsplash.com/photo-1425082661705-1834bfd09dca?q=80&w=2076&auto=format&fit=crop" 
                      alt="Hamster" 
                      className="w-full h-full object-cover rounded-full border-2 lg:border-4 border-white shadow-lg"
                   />
                </div>

             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;