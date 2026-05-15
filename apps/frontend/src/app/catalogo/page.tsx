"use client";

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import ProductCard from '@/components/ui/ProductCard';
import { Filter, Search, Loader2 } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

export default function CatalogoPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: categories, isLoading: loadingCats } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/api/products/categories`);
      return res.data;
    }
  });

  const { data: products, isLoading: loadingProds } = useQuery({
    queryKey: ['products', selectedCategory],
    queryFn: async () => {
      const url = selectedCategory 
        ? `${API_URL}/api/products?categoryId=${selectedCategory}`
        : `${API_URL}/api/products`;
      const res = await axios.get(url);
      return res.data;
    }
  });

  return (
    <div className="pt-32 pb-24 min-h-screen px-6 max-w-7xl mx-auto">
      {/* Header Catalogo */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nuestro <span className="gold-gradient">Catálogo</span></h1>
          <p className="text-gray-400">Encuentra los mejores licores y packs para tus momentos especiales.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Buscar botella..."
              className="bg-surface border border-white/10 rounded-2xl py-3 pl-12 pr-6 focus:border-gold outline-none transition-all w-full md:w-64"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filtros Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="flex items-center gap-2 mb-6 text-gold font-bold uppercase text-sm tracking-widest">
            <Filter size={16} />
            Filtrar por categoría
          </div>
          
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => setSelectedCategory(null)}
              className={`text-left px-5 py-3 rounded-xl transition-all ${!selectedCategory ? 'bg-gold text-night-black font-bold' : 'hover:bg-white/5 text-gray-400'}`}
            >
              Todos los productos
            </button>
            {categories?.map((cat: any) => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-left px-5 py-3 rounded-xl transition-all ${selectedCategory === cat.id ? 'bg-gold text-night-black font-bold' : 'hover:bg-white/5 text-gray-400'}`}
              >
                {cat.name}
              </button>
            ))}
            {loadingCats && (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="animate-spin text-gold" />
              </div>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {loadingProds ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="animate-spin text-gold" size={48} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {products?.data?.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          {!loadingProds && products?.data?.length === 0 && (
            <div className="text-center py-24 glass rounded-3xl flex flex-col items-center">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <Search size={40} className="text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Sin existencias</h3>
              <p className="text-gray-500 max-w-xs mx-auto">No hay botellas que coincidan con tu búsqueda en este momento. Intenta con otro filtro.</p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
