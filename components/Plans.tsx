import React from 'react';
import { Check, Crown, Sparkles } from 'lucide-react';

const Plans: React.FC = () => {
  return (
    <section id="plans" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-500 font-bold tracking-widest uppercase text-xs mb-3 reveal">Clube de Vantagens</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4 reveal delay-100">Escolha o melhor plano para seu pet</h3>
          <p className="text-gray-600 text-lg reveal delay-200">
            Economize e mantenha seu melhor amigo sempre limpo e saudável com nossos pacotes mensais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          
          {/* Basic Plan */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all relative group reveal delay-100">
            <h4 className="font-display font-bold text-2xl text-gray-900 mb-2">Banho Avulso</h4>
            <p className="text-gray-500 text-sm mb-6">Para aquela limpeza ocasional.</p>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-gray-400 font-medium">R$</span>
              <span className="text-4xl font-bold text-gray-900">50</span>
              <span className="text-gray-400">/vez</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <Check size={18} className="text-green-500 flex-shrink-0" /> Banho com produtos premium
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <Check size={18} className="text-green-500 flex-shrink-0" /> Corte de unhas
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-sm">
                <Check size={18} className="text-green-500 flex-shrink-0" /> Limpeza de ouvidos
              </li>
            </ul>
            <a href="https://wa.me/5511999999999?text=Quero%20agendar%20um%20banho%20avulso" className="block w-full py-3 px-6 rounded-xl border-2 border-primary-100 text-primary-600 font-bold text-center hover:bg-primary-50 transition-colors">
              Agendar Agora
            </a>
          </div>

          {/* Recommended Plan */}
          <div className="bg-white rounded-3xl p-8 border-2 border-primary-500 shadow-2xl relative transform md:-translate-y-4 reveal delay-300">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white px-6 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 whitespace-nowrap">
              <Sparkles size={14} /> Mais Popular
            </div>
            <h4 className="font-display font-bold text-2xl text-gray-900 mb-2">Clube do Banho</h4>
            <p className="text-gray-500 text-sm mb-6">Ideal para manter a higiene em dia.</p>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-gray-400 font-medium">R$</span>
              <span className="text-5xl font-bold text-primary-600">160</span>
              <span className="text-gray-400">/mês</span>
            </div>
            <p className="text-xs text-green-600 font-semibold mb-6 bg-green-50 p-2 rounded-lg text-center">Economize R$ 40,00 por mês</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-800 font-medium text-sm">
                <div className="bg-primary-100 p-1 rounded-full"><Check size={14} className="text-primary-600" /></div>
                4 Banhos Completos (1x semana)
              </li>
              <li className="flex items-center gap-3 text-gray-800 font-medium text-sm">
                <div className="bg-primary-100 p-1 rounded-full"><Check size={14} className="text-primary-600" /></div>
                Tosa Higiênica Inclusa
              </li>
              <li className="flex items-center gap-3 text-gray-800 font-medium text-sm">
                <div className="bg-primary-100 p-1 rounded-full"><Check size={14} className="text-primary-600" /></div>
                Hidratação Profunda (1x mês)
              </li>
              <li className="flex items-center gap-3 text-gray-800 font-medium text-sm">
                <div className="bg-primary-100 p-1 rounded-full"><Check size={14} className="text-primary-600" /></div>
                Taxi Dog (Raio de 3km)
              </li>
            </ul>
            <a href="https://wa.me/5511999999999?text=Quero%20assinar%20o%20Clube%20do%20Banho" className="block w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold text-center hover:shadow-lg hover:scale-105 transition-all">
              Assinar Clube
            </a>
          </div>

          {/* VIP Plan */}
          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-xl text-white relative overflow-hidden group reveal delay-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <h4 className="font-display font-bold text-2xl text-white mb-2 flex items-center gap-2">
              <Crown size={20} className="text-yellow-400" /> VIP Star
            </h4>
            <p className="text-gray-400 text-sm mb-6">Cuidado total e saúde garantida.</p>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-gray-500 font-medium">R$</span>
              <span className="text-4xl font-bold text-white">280</span>
              <span className="text-gray-500">/mês</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Check size={18} className="text-primary-500 flex-shrink-0" /> Tudo do Clube do Banho
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Check size={18} className="text-primary-500 flex-shrink-0" /> 1 Tosa Geral no mês
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Check size={18} className="text-primary-500 flex-shrink-0" /> Consulta Veterinária (Check-up)
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Check size={18} className="text-primary-500 flex-shrink-0" /> Desconto de 10% na Loja
              </li>
            </ul>
            <a href="https://wa.me/5511999999999?text=Quero%20o%20plano%20VIP" className="block w-full py-3 px-6 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-center hover:bg-white hover:text-gray-900 transition-all">
              Ser VIP
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Plans;