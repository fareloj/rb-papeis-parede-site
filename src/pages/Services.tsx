import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, Shield, ThumbsUp } from 'lucide-react';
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
      icon: <Clock className="w-8 h-8 text-blue-800" />,
      title: '1. Orçamento e Agendamento',
      description: 'Entre em contato, envie as medidas ou solicite uma visita. Aprovando o orçamento, agendamos a melhor data.'
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-800" />,
      title: '2. Preparação da Parede',
      description: 'Avaliamos e preparamos a superfície, corrigindo pequenas imperfeições para garantir um acabamento perfeito.'
    },
    {
      icon: <ThumbsUp className="w-8 h-8 text-blue-800" />,
      title: '3. Instalação Profissional',
      description: 'Nossa equipe realiza a aplicação com técnica apurada, garantindo o casamento perfeito das estampas.'
    },
    {
      icon: <Check className="w-8 h-8 text-blue-800" />,
      title: '4. Limpeza e Entrega',
      description: 'Deixamos o ambiente limpo e organizado, pronto para você desfrutar da sua nova decoração.'
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Header */}
      <div className="bg-blue-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Nossos Serviços</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Excelência técnica e acabamento refinado em cada metro quadrado.
          </p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                <div className="lg:w-1/2">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="rounded-lg shadow-xl w-full h-[400px] object-cover"
                  />
                </div>
                <div className="lg:w-1/2">
                  <h2 className="text-3xl font-bold text-blue-800 mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="bg-amber-100 p-1 rounded-full">
                          <Check className="w-4 h-4 text-amber-600" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a 
                    href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de solicitar um orçamento para o serviço: Residencial/Comercial."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button>Solicitar Orçamento via WhatsApp</Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Como Funciona</h2>
            <p className="text-gray-600">Nosso processo de trabalho é simples e transparente</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Dúvidas sobre qual o melhor papel para seu ambiente?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Nossa equipe pode orientar você na escolha do material ideal para cada superfície.
          </p>
          <a 
            href="https://wa.me/5511973920342?text=Olá, Robson! Tenho dúvidas sobre qual o melhor papel de parede para meu ambiente."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" size="lg">Fale Conosco no WhatsApp</Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
