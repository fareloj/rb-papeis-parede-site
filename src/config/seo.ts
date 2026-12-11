export const PUBLIC_SITE_URL = 'https://rbpapeisdeparede.com.br';
const brand = 'RB Papéis de Parede';

export const pages = {
  '/': {
    title: brand + ' — Instalação em São Paulo',
    description: 'Instalação profissional de papel de parede em São Paulo e região metropolitana. Orçamento via WhatsApp.',
    image: '/portfolio/1.jpeg',
  },
  '/servicos': {
    title: 'Serviços de instalação | ' + brand,
    description: 'Conheça os serviços de instalação de papel de parede da RB para ambientes residenciais e comerciais.',
    image: '/portfolio/2.jpeg',
  },
  '/portfolio': {
    title: 'Portfólio de instalações | ' + brand,
    description: 'Veja projetos de instalação de papel de parede da RB em salas, quartos, lavabos e espaços comerciais.',
    image: '/portfolio/sala.jpeg',
  },
  '/loja': {
    title: 'Loja de papéis de parede e acessórios | ' + brand,
    description: 'Explore papéis de parede, cantoneiras e acessórios e consulte disponibilidade no WhatsApp.',
    image: '/store/202363-1200-auto.webp',
  },
  '/experimentar': {
    title: 'Experimente papéis de parede em 3D | ' + brand,
    description: 'Veja as estampas da loja da RB aplicadas em uma sala 3D. Experimente as coleções Elegance e Harmonia antes de pedir orçamento.',
    image: '/experimentar/sala.jpg',
  },
  '/contato': {
    title: 'Contato e orçamento | ' + brand,
    description: 'Solicite um orçamento para instalação de papel de parede em São Paulo e região metropolitana.',
    image: '/portfolio/1.jpeg',
  },
  '/admin': {
    title: 'Área administrativa | ' + brand,
    description: 'Área administrativa da RB Papéis de Parede.',
    image: '/portfolio/1.jpeg',
  },
} as const;

export function pageMetadata(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const known = Object.prototype.hasOwnProperty.call(pages, path);
  const page = known ? pages[path as keyof typeof pages] : pages['/'];
  const url = PUBLIC_SITE_URL + (known ? path : '/');
  const image = PUBLIC_SITE_URL + page.image;
  return {
    title: page.title,
    url,
    tags: {
      description: page.description,
      robots: !known || path === '/admin' ? 'noindex, follow' : 'index, follow',
      'og:title': page.title,
      'og:description': page.description,
      'og:url': url,
      'og:image': image,
      'twitter:title': page.title,
      'twitter:description': page.description,
      'twitter:image': image,
    },
  };
}
