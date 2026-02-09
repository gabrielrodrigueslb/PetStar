import React from 'react';
import { Scissors, Stethoscope, Home, ShoppingBag, Truck, HeartPulse } from 'lucide-react';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      id: '1',
      title: 'Banho e Tosa',
      description: 'Estética completa com produtos premium, tosa na tesoura, hidratação e muito carinho.',
      icon: <Scissors size={32} />,
      price: 'A partir de R$ 50'
    },
    {
      id: '2',
      title: 'Clínica Veterinária',
      description: 'Consultas, vacinas e exames com equipe qualificada. Plantão para emergências.',
      icon: <Stethoscope size={32} />,
      price: 'Consulte valores'
    },
    {
      id: '3',
      title: 'Hotelzinho Pet',
      description: 'Hospedagem segura e divertida com monitoramento 24h e atividades diárias.',
      icon: <Home size={32} />,
      price: 'Diárias a partir de R$ 80'
    },
    {
      id: '4',
      title: 'Pet Shop Delivery',
      description: 'Rações, acessórios e farmácia veterinária entregues no conforto da sua casa.',
      icon: <ShoppingBag size={32} />
    },
    {
      id: '5',
      title: 'Táxi Pet',
      description: 'Transporte seguro e climatizado para buscar e levar seu melhor amigo.',
      icon: <Truck size={32} />
    },
    {
      id: '6',
      title: 'Especialidades',
      description: 'Cardiologia, Dermatologia, Ortopedia e Oftalmologia veterinária.',
      icon: <HeartPulse size={32} />
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-500 font-semibold tracking-wide uppercase text-sm mb-2 reveal">Nossos Serviços</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4 reveal delay-100">Tudo que seu pet precisa em um só lugar</h3>
          <p className="text-gray-600 text-lg reveal delay-200">
            Oferecemos uma experiência completa de cuidado, saúde e bem-estar para cães e gatos de todos os portes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group reveal delay-${Math.min((index + 1) * 100, 500)}`}
            >
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 mb-4">{service.description}</p>
              {service.price && (
                <div className="text-sm font-semibold text-secondary-600 bg-secondary-50 inline-block px-3 py-1 rounded-full">
                  {service.price}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;