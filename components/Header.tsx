import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Calendar } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '#home', active: true },
    { name: 'Quem Somos', href: '#about', active: false },
    { name: 'Planos', href: '#plans', active: false },
    { name: 'Contato', href: '#contact', active: false },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-gray-900 border-b border-gray-100 text-gray-600 py-2.5 text-xs font-medium tracking-wide text-[#ff8c00]">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 hover:text-primary-500 transition-colors cursor-pointer">
              <Phone size={14} strokeWidth={1.5} />
              (11) 99999-9999
            </span>
            <span className="flex items-center gap-2 hover:text-primary-500 transition-colors cursor-pointer">
              <Mail size={14} strokeWidth={1.5} />
              contato@petstar.com.br
            </span>
          </div>
          <div className="flex items-center gap-2 hover:text-primary-500 transition-colors cursor-pointer">
            <MapPin size={14} strokeWidth={1.5} />
            Av. dos Pets, 123 - Jardins, SP
          </div>
        </div>
      </div>

      {/* Main Header - Sticky & Clean */}
      <header 
        className={`sticky top-0 w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm ${
          isScrolled ? 'shadow-sm py-3' : 'py-5'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo(0, 0)}>
              <div className="text-gray-900 group-hover:text-primary-500 transition-colors">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-current">
                   <path d="M12 2C13.1046 2 14 2.89543 14 4C14 5.10457 13.1046 6 12 6C10.8954 6 10 5.10457 10 4C10 2.89543 10.8954 2 12 2Z" />
                   <path d="M17 3C18.1046 3 19 3.89543 19 5C19 6.10457 18.1046 7 17 7C15.8954 7 15 6.10457 15 5C15 3.89543 15.8954 3 17 3Z" />
                   <path d="M7 3C8.10457 3 9 3.89543 9 5C9 6.10457 8.10457 7 7 7C5.89543 7 5 6.10457 5 5C5 3.89543 5.89543 3 7 3Z" />
                   <path d="M5.5 10C4.67157 10 4 10.6716 4 11.5V13.5C4 16.5 7 19 12 19C17 19 20 16.5 20 13.5V11.5C20 10.6716 19.3284 10 18.5 10C17.6716 10 17 10.6716 17 11.5V13C17 13.5523 16.5523 14 16 14C15.4477 14 15 13.5523 15 13V10.5C15 9.67157 14.3284 9 13.5 9C12.6716 9 12 9.67157 12 10.5V12C12 12.5523 11.5523 13 11 13C10.4477 13 10 12.5523 10 12V11.5C10 10.6716 9.32843 10 8.5 10C7.67157 10 7 10.6716 7 11.5V13C7 13.5523 6.55228 14 6 14C5.44772 14 5 13.5523 5 13V11.5C5 10.6716 4.32843 10 5.5 10Z" />
                </svg>
              </div>
              <span className="font-display font-bold text-2xl text-gray-900 tracking-tight">
                Pet<span className="text-primary-500">Star</span>
              </span>
            </div>

            {/* Centered Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm uppercase tracking-wide font-bold transition-all relative ${
                    item.active ? 'text-primary-500' : 'text-gray-600 hover:text-primary-500'
                  }`}
                >
                  {item.name}
                  {item.active && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                  )}
                </a>
              ))}
            </nav>

            {/* Right Side CTA */}
            <div className="hidden lg:flex items-center">
              <a 
              target="_blank"
               rel="noopener noreferrer"
                href="https://api.whatsapp.com/send/?phone=5531984056082&text=Olá%20PetStar!%20Gostaria%20de%20agendar%20uma%20visita."
                className="bg-black text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-primary-500 transition-colors flex items-center gap-2 shadow-lg"
              >
                <Calendar size={16} />
                Agendar
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-800 focus:outline-none p-2"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 font-bold hover:text-primary-500 text-lg py-2 px-2 rounded-lg hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a 
               href="https://wa.me/5511999999999"
               className="mt-4 w-full bg-primary-500 text-white text-center font-bold py-3 rounded-xl"
            >
              Agendar Visita
            </a>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;