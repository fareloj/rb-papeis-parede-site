import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bars3Icon, PhoneIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { Button } from '../ui/Button';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Início', href: '/' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Portfólio', href: '/portfolio' },
    { name: 'Experimentar', href: '/experimentar' },
    { name: 'Loja', href: '/loja' },
    { name: 'Contato', href: '/contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white/95 shadow-sm sticky top-0 z-50 backdrop-blur">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 items-center space-x-2">
            <span className="text-xl font-bold tracking-tight text-blue-900 sm:text-2xl">
              RB <span className="text-amber-500">Papéis de Parede</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Navegação principal">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`relative py-2 text-sm font-semibold transition-colors hover:text-blue-800 ${
                  isActive(item.href) ? 'text-blue-800 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-amber-500' : 'text-gray-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <a 
              href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de solicitar um orçamento."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp" size="sm" className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4" />
                <span>Orçamento Grátis</span>
              </Button>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              className="min-h-11 min-w-11 grid place-items-center text-gray-600 hover:text-blue-800 focus-visible:outline-blue-800"
            >
              {isMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-white border-t" aria-label="Navegação principal">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(item.href)
                    ? 'bg-blue-50 text-blue-800'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-blue-800'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 px-3">
              <a 
                href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button variant="whatsapp" className="w-full flex items-center justify-center gap-2">
                  <PhoneIcon className="w-4 h-4" />
                  <span>Orçamento Grátis</span>
                </Button>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
