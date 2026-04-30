import React from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon, ClockIcon, HandThumbUpIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';
import { Button } from '../components/ui/Button';

const Services = () => {
  const services = [
    {
      title: 'Residencial',
      description: 'Transforme sua casa com nossa instalação especializada. Atendemos todos os ambientes: quartos, salas, halls, lavabos e cozinhas.',
      features: ['Papel de parede vinílico', 'Papel de parede TNT', 'Mica e palha natural'],
      image: '/services/RERE.jpeg'
    },
    {
      title: 'Comercial e Corporativo',
      description: 'Soluções ideais para escritórios, lojas, hotéis e clínicas. Rapidez na execução para não impactar seu negócio.',
      features: ['Materiais de alta durabilidade', 'Acabamento profissional', 'Limpeza pós-obra'],
      image: '/services/COCO.jpeg'
    },
    {
      title: 'Infantil',
      description: 'Crie um mundo mágico para as crianças. Instalação de papéis temáticos, faixas e painéis com todo cuidado e carinho.',
      features: ['Instalação rápida', 'Temas variados', 'Durabilidade garantida'],
      image: '/services/IFIF.jpeg'
    }
  ];

  const process = [
    {
      icon: <ClockIcon className="w-8 h-8 text-blue-800" />,
      title: '1. Orçamento e Agendamento',
      description: 'Entre em contato, envie as medidas ou solicite uma visita. Aprovando o orçamento, agendamos a melhor data.'
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8 text-blue-800" />,
      title: '2. Preparação da Parede',
      description: 'Avaliamos e preparamos a superfície, corrigindo pequenas imperfeições para garantir um acabamento perfeito.'
    },
    {
      icon: <HandThumbUpIcon className="w-8 h-8 text-blue-800" />,
      title: '3. Instalação Profissional',
      description: 'Nossa equipe realiza a aplicação com técnica apurada, garantindo o casamento perfeito das estampas.'
    },
    {
      icon: <CheckIcon className="w-8 h-8 text-blue-800" />,
      title: '4. Limpeza e Entrega',
      description: 'Deixamos o ambiente limpo e organizado, pronto para você desfrutar da sua nova decoração.'
    }
  ];

  return (
    <div className="bg-gray-50 text-[15px] text-slate-700">
      {/* Hero Header */}
      <div className="bg-blue-950 text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-300">Serviços</p>
          <h1 className="text-3xl font-bold mb-4 sm:text-4xl">Instalação com técnica e acabamento</h1>
          <p className="text-base leading-7 text-blue-100 max-w-2xl mx-auto sm:text-lg">
            Excelência técnica e acabamento refinado em cada metro quadrado.
          </p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-20 sm:space-y-28">
            {services.map((service, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 items-center lg:gap-14`}>
                <div className="lg:w-1/2">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="rounded-lg shadow-lg w-full aspect-[4/3] object-cover"
                  />
                </div>
                <div className="lg:w-1/2">
                  <h2 className="text-2xl font-bold text-blue-900 mb-4 sm:text-3xl">{service.title}</h2>
                  <p className="text-base text-slate-600 mb-6 leading-7">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="bg-amber-100 p-1 rounded-full">
                          <CheckIcon className="w-4 h-4 text-amber-600" />
                        </div>
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de solicitar um orçamento para o serviço: Residencial/Comercial."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="whatsapp" className="gap-2">Solicitar orçamento via WhatsApp</Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 sm:text-3xl">Como funciona</h2>
            <p className="text-sm text-slate-600 sm:text-base">Nosso processo de trabalho é simples e transparente</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-6">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-5 sm:text-3xl">Dúvidas sobre qual o melhor papel para seu ambiente?</h2>
          <p className="text-base leading-7 text-blue-100 mb-8 max-w-3xl mx-auto sm:text-lg">
            Nossa equipe pode orientar você na escolha do material ideal para cada superfície.
          </p>
          <a 
            href="https://wa.me/5511973920342?text=Olá, Robson! Tenho dúvidas sobre qual o melhor papel de parede para meu ambiente."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="whatsapp" size="lg">Fale conosco no WhatsApp</Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
