import React from 'react';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 relative reveal">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                alt="Veterinária cuidando de um cachorro" 
                className="w-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl hidden md:block border-l-4 border-primary-500 reveal delay-300">
              <p className="text-4xl font-bold text-primary-500 mb-1">10+</p>
              <p className="text-gray-600 font-medium">Anos de <br/>Experiência</p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-primary-500 font-semibold tracking-wide uppercase text-sm mb-2 reveal">Quem Somos</h2>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-6 reveal delay-100">Paixão por animais é o que nos move</h3>
            
            <p className="text-gray-600 text-lg mb-6 leading-relaxed reveal delay-200">
              Fundada em 2014, a PetStar nasceu do sonho de criar um espaço onde a saúde e o bem-estar animal fossem tratados com a excelência que eles merecem.
            </p>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed reveal delay-200">
              Nossa equipe é formada por veterinários apaixonados e esteticistas certificados, prontos para oferecer o tratamento mais carinhoso e profissional para seu melhor amigo.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                'Equipe 100% qualificada e apaixonada',
                'Ambiente esterilizado e seguro',
                'Tecnologia de ponta para diagnósticos',
                'Atendimento personalizado'
              ].map((item, index) => (
                <li key={index} className={`flex items-center gap-3 text-gray-700 font-medium reveal delay-${300 + (index * 100)}`}>
                  <CheckCircle className="text-secondary-500 flex-shrink-0" size={20} />
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact" className="text-primary-600 font-bold hover:text-primary-700 inline-flex items-center gap-2 group reveal delay-500">
              Conheça nossa estrutura
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;