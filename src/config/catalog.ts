export const wallpapers = [
  {
    id: 1,
    slug: 'elegance',
    nome: 'Coleção Elegance',
    descricao: 'Sofisticação atemporal para transformar seus ambientes.',
    url_imagem: '/store/wiler.png',
    repeatWidth: 160,
    textureInset: 0.04,
    categoria: 'Papéis de Parede Kan Tai',
  },
  {
    id: 3,
    slug: 'harmonia',
    nome: 'Coleção Harmonia',
    descricao: 'Equilíbrio perfeito entre cores e texturas naturais.',
    url_imagem: '/store/202363-1200-auto.webp',
    repeatWidth: 400,
    textureInset: 0,
    categoria: 'Papéis de Parede Wiler-K',
  },
] as const;

export type Wallpaper = (typeof wallpapers)[number];

export function wallpaperPreviewPath(slug: Wallpaper['slug']) {
  return '/experimentar?papel=' + slug;
}
