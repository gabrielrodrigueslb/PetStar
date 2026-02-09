import React from 'react';
import { Facebook, Instagram, Twitter, PawPrint } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
               <div className="bg-primary-500 p-1.5 rounded-full">
                 <PawPrint className="h-5 w-5 text-white" />
               </div>
               <span className="font-display font-bold text-2xl text-white">
                 Pet<span className="text-primary-500">Star</span>
               </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Cuidando do seu melhor amigo com amor, carinho e profissionalismo. A referência em cuidados pet na região.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-primary-500 transition-colors">Início</a></li>
              <li><a href="#services" className="hover:text-primary-500 transition-colors">Serviços</a></li>
              <li><a href="#about" className="hover:text-primary-500 transition-colors">Quem Somos</a></li>
              <li><a href="#testimonials" className="hover:text-primary-500 transition-colors">Depoimentos</a></li>
              <li><a href="#contact" className="hover:text-primary-500 transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-500 transition-colors">Banho e Tosa</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Consulta Veterinária</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Vacinação</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Hotel Pet</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Day Care</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Siga-nos</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-500 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-500 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-500 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} PetStar Premium Care. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;