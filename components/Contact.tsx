import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Info Side */}
          <div className="reveal">
            <h2 className="text-primary-500 font-semibold tracking-wide uppercase text-sm mb-2">Fale Conosco</h2>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-6">Estamos esperando sua visita</h3>
            <p className="text-gray-600 mb-8">
              Venha tomar um café conosco e traga seu pet para conhecer nosso espaço. Agende uma avaliação gratuita!
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Endereço</h4>
                  <p className="text-gray-600">Av. dos Pets, 123 - Jardins<br/>São Paulo - SP, 01234-567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Telefone / WhatsApp</h4>
                  <p className="text-gray-600">(11) 99999-9999</p>
                  <p className="text-gray-600">(11) 3333-3333</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="text-gray-600">contato@petstar.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-100 p-3 rounded-lg text-primary-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Horário de Funcionamento</h4>
                  <p className="text-gray-600">Seg - Sex: 08:00 - 19:00</p>
                  <p className="text-gray-600">Sáb: 09:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map & Form Side */}
          <div className="bg-gray-50 rounded-2xl p-2 overflow-hidden shadow-inner reveal delay-200">
             {/* Fake Map for Demo Purpose */}
             <div className="w-full h-64 bg-gray-200 rounded-xl mb-6 relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  alt="Mapa da localização"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <MapPin className="text-primary-500" size={20} />
                    <span className="font-bold text-gray-800">Estamos aqui!</span>
                  </div>
                </div>
             </div>

             <form className="px-4 pb-4" onSubmit={(e) => e.preventDefault()}>
                <h4 className="font-bold text-lg mb-4 text-gray-800">Envie uma mensagem rápida</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Seu Nome" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" />
                  <input type="tel" placeholder="Seu WhatsApp" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all" />
                </div>
                <textarea placeholder="Como podemos ajudar?" rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all mb-4"></textarea>
                <button className="w-full bg-secondary-600 text-white font-bold py-3 rounded-lg hover:bg-secondary-700 transition-colors">
                  Enviar Mensagem
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;