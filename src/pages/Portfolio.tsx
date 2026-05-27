import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassPlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/solid';

interface Category {
  id: string;
  nome: string;
  slug: string;
}

interface Project {
  id: string;
  titulo: string;
  descricao: string;
  categoria_id: string;
  url_imagem: string;
}

// Fallback data with real images from user
const FALLBACK_PROJECTS = [
  {
    id: '1',
    titulo: 'Sala de Estar Sofisticada',
    descricao: 'Instalação de papel de parede com textura refinada, trazendo elegância ao ambiente.',
    categoria_slug: 'sala',
    url_imagem: '/portfolio/sala.jpeg'
  },
  {
    id: '3',
    titulo: 'Banheiro Lavabo',
    descricao: 'Acabamento perfeito em cantos e recortes.',
    categoria_slug: 'banheiro',
    url_imagem: '/portfolio/lavabo.jpeg'
  },
  {
    id: '5',
    titulo: 'Decoração Infantil',
    descricao: 'Papel de parede temático instalado com cuidado.',
    categoria_slug: 'quarto',
    url_imagem: '/portfolio/quartoIF.jpeg'
  },
  {
    id: '7',
    titulo: 'Hall de Entrada',
    descricao: 'Primeira impressão marcante com papel de parede premium.',
    categoria_slug: 'sala',
    url_imagem: '/portfolio/hall.jpeg'
  },
  {
    id: '11',
    titulo: 'Banheiro Comercial',
    descricao: 'Valorização do espaço comercial com design arrojado.',
    categoria_slug: 'comercial',
    url_imagem: '/portfolio/banheiro-comer.jpeg'
  }
];

// Fallback estático caso o banco esteja vazio
const GALLERY_PHOTOS_FALLBACK = [
  '/portfolio/1.jpeg',
  '/portfolio/2.jpeg',
  '/portfolio/3.jpeg',
  '/portfolio/4.jpeg',
  '/portfolio/5.jpeg',
  '/portfolio/6.jpeg',
  '/portfolio/7.jpeg',
  '/portfolio/8.jpeg',
  '/portfolio/9.jpeg',
  '/portfolio/10.jpeg',
  '/portfolio/11.jpeg',
];

const Portfolio = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isGalleryMode, setIsGalleryMode] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const [projectsRes, galeriaRes] = await Promise.all([
        supabase
          .from('projetos')
          .select('*, imagens_projetos(url_imagem, principal)')
          .eq('ativo', true),
        supabase
          .from('galeria_fotos')
          .select('url_imagem')
          .order('created_at', { ascending: false }),
      ]);

      if (!projectsRes.error) {
        const formattedProjects = projectsRes.data?.map((p: any) => ({
          id: p.id,
          titulo: p.titulo,
          descricao: p.descricao,
          categoria_id: p.categoria_id,
          url_imagem:
            p.imagens_projetos?.find((img: any) => img.principal)?.url_imagem ||
            p.imagens_projetos?.[0]?.url_imagem ||
            '/portfolio/1.jpeg',
        })) || [];
        setProjects(formattedProjects);
      }

      const dbPhotos = (!galeriaRes.error && galeriaRes.data)
        ? galeriaRes.data.map((f: any) => f.url_imagem)
        : [];
      setGalleryPhotos([...dbPhotos, ...GALLERY_PHOTOS_FALLBACK]);
    } catch (error) {
      console.error('Error fetching data:', error);
      setGalleryPhotos(GALLERY_PHOTOS_FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  // Merge database projects with fallback if database is empty
  const displayProjects = projects.length > 0 ? projects : FALLBACK_PROJECTS.map(p => ({
    ...p,
    categoria_id: 'unknown'
  }));

  const allImages = [
    ...displayProjects.map(p => p.url_imagem),
    ...galleryPhotos,
  ];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + allImages.length) % allImages.length);
    }
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % allImages.length);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen text-[15px] text-slate-700">
      {/* Header */}
      <div className="bg-blue-950 text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-300">Portfólio</p>
          <h1 className="text-3xl font-bold mb-4 sm:text-4xl">Ambientes transformados</h1>
          <p className="text-base leading-7 text-blue-100 max-w-2xl mx-auto sm:text-lg">
            Confira alguns de nossos trabalhos realizados e inspire-se para seu próximo projeto conosco.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Projects Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayProjects.map((project, index) => (
                <div key={project.id} className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 group">
                  <div 
                    className="relative overflow-hidden h-64 cursor-pointer"
                    onClick={() => {
                      setSelectedImageIndex(index);
                      setIsGalleryMode(false);
                    }}
                  >
                    <img 
                      src={project.url_imagem} 
                      alt={project.titulo}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-white flex flex-col items-center gap-2">
                        <MagnifyingGlassPlusIcon className="w-8 h-8" />
                        <span className="font-medium">Ver Foto</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.titulo}</h3>
                    <p className="text-gray-600 line-clamp-2">{project.descricao}</p>
                    <a 
                      href={`https://wa.me/5511973920342?text=Olá, Robson! Gostaria de mais detalhes sobre o projeto: ${project.titulo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block"
                    >
                      <Button variant="whatsapp" className="w-full">
                        Consultar projeto
                      </Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center mt-12">
              <Button 
                onClick={() => {
                  setSelectedImageIndex(displayProjects.length);
                  setIsGalleryMode(true);
                }}
                className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 font-bold transition-all shadow-lg flex items-center gap-2"
              >
                <MagnifyingGlassPlusIcon className="w-5 h-5" />
                Ver mais fotos na galeria
              </Button>
            </div>

            {projects.length === 0 && !loading && (
              <></>
            )}
          </>
        )}
      </div>

      {/* Image Modal / Gallery Slider */}
      {selectedImageIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={() => setSelectedImageIndex(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-[60] bg-black/50 p-2 rounded-md"
            onClick={() => setSelectedImageIndex(null)}
          >
            <XMarkIcon className="w-8 h-8" />
          </button>

          {/* Navigation Arrows */}
          <button 
            className="absolute left-4 md:left-8 text-white hover:text-blue-400 transition-colors z-[60] bg-black/50 p-3 rounded-md"
            onClick={handlePrevImage}
          >
            <ChevronLeftIcon className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          <button 
            className="absolute right-4 md:right-8 text-white hover:text-blue-400 transition-colors z-[60] bg-black/50 p-3 rounded-md"
            onClick={handleNextImage}
          >
            <ChevronRightIcon className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center gap-4">
            <img 
              src={allImages[selectedImageIndex]} 
              alt={`Foto ${selectedImageIndex + 1}`} 
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl select-none"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="text-white text-center bg-black/50 px-6 py-2 rounded-md">
              <span className="font-medium">
                {selectedImageIndex + 1} / {allImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
