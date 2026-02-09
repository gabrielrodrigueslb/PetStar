import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Mariana Souza',
      pet: 'Mãe do Thor (Golden)',
      text: 'Simplesmente o melhor banho e tosa da região! O Thor volta sempre cheiroso, com o pelo macio e super feliz. Confio de olhos fechados.',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: '2',
      name: 'Carlos Mendes',
      pet: 'Pai da Luna (SRD)',
      text: 'A Dra. Ana foi incrível no tratamento da Luna. Diagnóstico preciso e muito carinho durante todo o processo. Recomendo demais!',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: '3',
      name: 'Fernanda Lima',
      pet: 'Mãe do Paçoca (Shih Tzu)',
      text: 'O hotelzinho é fantástico. Recebi fotos e vídeos todos os dias enquanto viajava. Voltei e o Paçoca nem queria vir embora!',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-primary-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-2 reveal">Depoimentos</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-gray-900 reveal delay-100">O que dizem nossos clientes</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={t.id} className={`bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow reveal delay-${Math.min((index + 1) * 100, 500)}`}>
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h5 className="font-bold text-gray-900">{t.name}</h5>
                  <span className="text-sm text-gray-500">{t.pet}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;