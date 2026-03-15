import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_NAME, SITE_URL } from '../../config/site';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              RB <span className="text-amber-500">Papéis de Parede</span>
            </h3>
            <p className="text-slate-300 mb-4">
              Especialistas em instalação e venda de papéis de parede residenciais e comerciais. 
              Transformando ambientes com qualidade e profissionalismo.
            </p>
            <a
              className="text-slate-300 hover:text-white transition-colors text-sm"
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE_URL}
            </a>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-300 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">Início</Link>
              </li>
              <li>
                <Link to="/servicos" className="text-slate-300 hover:text-white transition-colors">Serviços</Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-slate-300 hover:text-white transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link to="/loja" className="text-slate-300 hover:text-white transition-colors">Loja</Link>
              </li>
              <li>
                <Link to="/contato" className="text-slate-300 hover:text-white transition-colors">Contato</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-500 mt-1" />
                <span className="text-slate-300">(11) 97392-0342</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-500 mt-1" />
                <span className="text-slate-300">contato@rbpapeis.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 mt-1" />
                <span className="text-slate-300">São Paulo - SP<br />Atendemos toda a região</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
