import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img
          src="/portfolio/1.jpeg"
          alt="Instalação de Papel de Parede"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Transforme seus Ambientes com <span className="text-amber-500">Elegância</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
            Especialistas em instalação de papéis de parede residenciais e comerciais.
            Qualidade, precisão e acabamento impecável.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de solicitar um orçamento para instalação de papel de parede."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="w-full sm:w-auto">
                Solicitar Orçamento via WhatsApp
              </Button>
            </a>
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 text-white border-white hover:bg-white/20">
                Ver Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Nossos Serviços</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferecemos soluções completas para transformar seu espaço com profissionalismo e dedicação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Instalação Residencial',
                description: 'Aplicação perfeita em quartos, salas, cozinhas e lavabos. Transforme sua casa em um lar aconchegante.',
                image: '/portfolio/2.jpeg'
              },
              {
                title: 'Instalação Comercial',
                description: 'Soluções para escritórios, lojas e consultórios. Valorize a imagem da sua empresa.',
                image: '/portfolio/11.jpeg'
              },
              {
                title: 'Papel de Parede Personalizado',
                description: 'Instalação de painéis fotográficos e papéis personalizados para projetos exclusivos.',
                image: '/portfolio/5.jpeg'
              }
            ].map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link to="/servicos" className="text-amber-600 font-medium hover:text-amber-700 inline-flex items-center gap-1">
                    Saiba mais <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Por que escolher a RBpapeis?</h2>
              <div className="space-y-6">
                {[
                  'Profissional altamente qualificado e experiente',
                  'Acabamento fino e atenção aos detalhes',
                  'Limpeza e organização durante o serviço',
                  'Pontualidade e compromisso com prazos',
                  'Garantia de satisfação em cada projeto'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-amber-500 flex-shrink-0" />
                    <span className="text-lg text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="/portfolio/3.jpeg" 
                alt="Instalação Profissional" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-blue-900 p-6 rounded-lg shadow-xl hidden md:block">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-6 h-6 text-amber-500 fill-current" />
                  <span className="text-2xl font-bold">5.0</span>
                </div>
                <p className="font-medium">Avaliação dos Clientes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-6">Pronto para transformar seu ambiente?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Entre em contato hoje mesmo pelo WhatsApp e solicite um orçamento sem compromisso. Teremos prazer em atender seu projeto.
          </p>
          <a 
            href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de falar com um especialista sobre meu projeto."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg" className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all">
              Falar com um Especialista no WhatsApp
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
