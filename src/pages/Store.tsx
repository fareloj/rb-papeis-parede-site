import React, { useEffect, useState } from 'react';
import {
  ArrowRightIcon,
  ChatBubbleLeftRightIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/solid';
import { Button } from '../components/ui/Button';
import { supabase } from '../lib/supabase';

interface Product {
  id: string | number;
  nome: string;
  descricao: string;
  url_imagem: string;
  categoria_loja: string;
}

const Store = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const FALLBACK_CATEGORIES = [
    {
      title: "Papéis de Parede Kan Tai",
      products: [
        {
          id: 1,
          nome: 'Coleção Elegance',
          descricao: 'Sofisticação atemporal para transformar seus ambientes.',
          url_imagem: '/store/wiler.png',
          categoria_loja: 'Papéis de Parede Kan Tai'
        }
      ]
    },
    {
      title: "Papéis de Parede Wiler-K",
      products: [
        {
          id: 3,
          nome: 'Coleção Harmonia',
          descricao: 'Equilíbrio perfeito entre cores e texturas naturais.',
          url_imagem: '/store/202363-1200-auto.webp',
          categoria_loja: 'Papéis de Parede Wiler-K'
        }
      ]
    },
    {
      title: "Cantoneiras e Acabamentos",
      products: [
        {
          id: 5,
          nome: 'Cantoneira de Acabamento PVC',
          descricao: 'Proteção e acabamento perfeito para cantos de parede.',
          url_imagem: '/store/cantoneira-pvc.jpeg',
          categoria_loja: 'Cantoneiras e Acabamentos'
        }
      ]
    },
    {
      title: "Colas e Acessórios",
      products: [
        {
          id: 6,
          nome: 'Cola Especial para Papel de Parede',
          descricao: 'Alta aderência e antimofo. Rende até 5 rolos.',
          url_imagem: '/store/shopping.webp',
          categoria_loja: 'Colas e Acessórios'
        }
      ]
    }
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('produtos')
        .select('*')
        .eq('ativo', true);

      if (error) throw error;
      if (data && data.length > 0) setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Group products by category
  const groupedProducts = products.length > 0 
    ? products.reduce((acc: any, product) => {
        const category = product.categoria_loja;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(product);
        return acc;
      }, {})
    : null;

  const displayCategories = groupedProducts 
    ? Object.keys(groupedProducts).map(category => ({
        title: category,
        products: groupedProducts[category]
      }))
    : FALLBACK_CATEGORIES;

  return (
    <div className="bg-gray-50 min-h-screen text-[15px] text-slate-700">
      {/* Hero Header */}
      <div className="bg-blue-950 text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-300">Loja digital</p>
          <h1 className="text-3xl font-bold mb-4 sm:text-4xl">Materiais para completar o projeto</h1>
          <p className="text-base leading-7 text-blue-100 max-w-2xl mx-auto sm:text-lg">
            Papéis de parede exclusivos e materiais de acabamento com a qualidade que você confia.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800"></div>
          </div>
        ) : (
          <>
            {(() => {
              const firstPaperIndex = displayCategories.findIndex(
                c => typeof c.title === 'string' && c.title.toLowerCase().includes('papéis de parede')
              );
              return displayCategories.map((category, idx) => (
              <div key={idx} className="mb-16">
                  {typeof category.title === 'string' && category.title.toLowerCase().includes('papéis de parede') ? (
                    idx === firstPaperIndex ? (
                      <h2 className="text-2xl font-bold text-gray-900 mb-10 border-l-4 border-blue-800 pl-4 sm:text-3xl">
                        Papéis de parede
                      </h2>
                    ) : null
                  ) : (
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-l-4 border-blue-800 pl-4">
                      {category.title}
                    </h2>
                  )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.products.map((product: any) => (
                    <div key={product.id} className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 group">
                      <div className="relative overflow-hidden h-64 bg-gray-100 flex items-center justify-center p-4">
                        <img 
                          src={product.url_imagem} 
                          alt={product.nome}
                          className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <a 
                            href={`https://wa.me/5511973920342?text=Olá, Robson! Quero consultar o valor e disponibilidade do produto: ${product.nome}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <Button variant="whatsapp" className="flex items-center gap-2">
                              <ChatBubbleLeftRightIcon className="w-4 h-4" />
                              Consultar no WhatsApp
                            </Button>
                          </a>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.nome}</h3>
                        <p className="text-gray-600 text-sm mb-4 min-h-[40px]">{product.descricao}</p>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                          <span className="text-lg font-semibold text-blue-800">Preço sob consulta</span>
                          <a 
                            href={`https://wa.me/5511973920342?text=Olá, Robson! Quero consultar o valor e disponibilidade do produto: ${product.nome}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-amber-600 hover:text-amber-700 font-medium text-sm flex items-center gap-1"
                          >
                            Consultar <ArrowRightIcon className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ));
            })()}

            {/* Catalog Banner */}
            <div className="mt-8 bg-amber-50 rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-amber-100">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold text-blue-900 mb-4">Atendimento Digital Personalizado</h2>
                <p className="text-lg text-gray-700 mb-6">
                  Como loja 100% digital, oferecemos um atendimento ágil e exclusivo via WhatsApp. 
                  Envie sua mensagem para conhecer nosso catálogo completo e tirar dúvidas.
                </p>
                <a 
                  href="https://wa.me/5511973920342?text=Olá, Robson! Gostaria de consultar o catálogo completo de papéis de parede."
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="whatsapp" size="lg" className="flex items-center gap-2">
                    <ChatBubbleLeftRightIcon className="w-5 h-5" />
                    Falar com consultor via WhatsApp
                  </Button>
                </a>
              </div>
              <div className="hidden md:block">
                <ShoppingBagIcon className="w-48 h-48 text-amber-200" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Store;
