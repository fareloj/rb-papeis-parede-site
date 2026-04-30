import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/solid';
import { Button } from '../components/ui/Button';

const whatsappBudget =
  'https://wa.me/5511973920342?text=Olá, Robson! Gostaria de solicitar um orçamento para instalação de papel de parede.';

const Home = () => {
  const services = [
    {
      title: 'Instalação residencial',
      description: 'Aplicação limpa em salas, quartos, lavabos e halls, com atenção ao encontro das estampas.',
      image: '/portfolio/2.jpeg',
    },
    {
      title: 'Ambientes comerciais',
      description: 'Execução ágil para lojas, clínicas e escritórios, reduzindo impacto na rotina do negócio.',
      image: '/portfolio/11.jpeg',
    },
    {
      title: 'Painéis e personalizados',
      description: 'Instalação de painéis fotográficos, papéis especiais e acabamentos de projeto.',
      image: '/portfolio/5.jpeg',
    },
  ];

  const stats = [
    { value: '5.0', label: 'avaliação dos clientes' },
    { value: 'SP', label: 'atendimento regional' },
    { value: '100%', label: 'foco em acabamento' },
  ];

  return (
    <div className="flex flex-col bg-white text-[15px] text-slate-700">
      <section className="relative min-h-[500px] overflow-hidden text-white sm:min-h-[540px]">
        <img
          src="/portfolio/1.jpeg"
          alt="Instalação de papel de parede geométrico"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/78" />
        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-center px-4 py-14 sm:min-h-[540px] sm:px-6 lg:px-8">
          <div className="max-w-2xl text-shadow-soft">
            <div className="mb-5 inline-flex items-center gap-2 rounded-md bg-white/12 px-3 py-2 text-xs font-semibold text-amber-100 ring-1 ring-white/20 backdrop-blur-md">
              <StarIcon className="h-4 w-4 text-amber-400" />
              Instalação profissional em São Paulo
            </div>
            <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:text-5xl">
              Transforme seus ambientes com elegância
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-100 sm:text-lg">
              Transformamos ambientes residenciais e comerciais com aplicação precisa, orientação na escolha do material e entrega organizada.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappBudget} target="_blank" rel="noopener noreferrer">
                <Button variant="whatsapp" size="lg" className="w-full gap-2 sm:w-auto">
                  <ChatBubbleLeftRightIcon className="h-5 w-5" />
                  Solicitar orçamento
                </Button>
              </a>
              <Link to="/portfolio">
                <Button variant="outline" size="lg" className="w-full border-white bg-white/10 text-white hover:bg-white/20 sm:w-auto">
                  Ver portfólio
                </Button>
              </Link>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {stats.map((item) => (
                <div key={item.label} className="border-l border-white/20 pl-4">
                  <div className="text-xl font-bold text-amber-400 sm:text-2xl">{item.value}</div>
                  <div className="mt-1 text-xs text-slate-200 sm:text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: ShieldCheckIcon, title: 'Parede preparada', text: 'Avaliação da superfície antes da aplicação.' },
            { icon: WrenchScrewdriverIcon, title: 'Recortes precisos', text: 'Encaixe em cantos, tomadas e emendas aparentes.' },
            { icon: SparklesIcon, title: 'Entrega limpa', text: 'Ambiente organizado e pronto para uso.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="rounded-md bg-blue-900 p-3 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-950">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">Serviços</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-900 sm:text-3xl">Soluções para cada tipo de ambiente</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Do orçamento à entrega, o foco é escolher o material correto e executar a instalação com precisão.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <img src={service.image} alt={service.title} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{service.description}</p>
                  <Link to="/servicos" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-900">
                    Conhecer serviço <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-950 py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">Acabamento</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Detalhes que fazem diferença no resultado final</h2>
            <div className="mt-8 space-y-4">
              {[
                'Alinhamento correto de estampas e texturas',
                'Proteção do ambiente durante o serviço',
                'Orientação para compra de metragem e material',
                'Pontualidade no agendamento e na entrega',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-400" />
                  <span className="text-slate-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="/portfolio/3.jpeg" alt="Acabamento de instalação profissional" className="aspect-[4/3] w-full rounded-lg object-cover shadow-2xl" />
            <div className="absolute bottom-4 left-4 rounded-lg bg-white p-5 text-blue-950 shadow-xl">
              <div className="flex items-center gap-2">
                <StarIcon className="h-5 w-5 text-amber-500" />
                <span className="text-2xl font-bold">5.0</span>
              </div>
              <p className="mt-1 text-sm font-semibold">Avaliação dos clientes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-blue-900 sm:text-3xl">Pronto para transformar seu ambiente?</h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Envie uma foto da parede e a metragem aproximada pelo WhatsApp para receber uma orientação inicial.
            </p>
          </div>
          <a href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de falar com um especialista sobre meu projeto." target="_blank" rel="noopener noreferrer">
            <Button variant="whatsapp" size="lg" className="gap-2">
              <ChatBubbleLeftRightIcon className="h-5 w-5" />
              Falar no WhatsApp
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
