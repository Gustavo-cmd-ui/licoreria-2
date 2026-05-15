"use client";

import Hero from "@/components/layout/Hero";
import ProductCard from "@/components/ui/ProductCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

export default function Home() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/api/products?limit=4`);
      return res.data;
    }
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      {/* Categories Preview */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <span className="w-8 h-1 bg-gold rounded-full" />
          Categorías Destacadas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Cervezas', image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?q=80&w=800&auto=format&fit=crop' },
            { name: 'Licores', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop' },
            { name: 'Combos', image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=800&auto=format&fit=crop' }
          ].map((category) => (
            <Link 
              href={`/catalogo`}
              key={category.name}
              className="group relative h-64 rounded-3xl overflow-hidden glass hover:border-gold/40 transition-all cursor-pointer"
            >
              <img 
                src={category.image} 
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night-black via-night-black/20 to-transparent z-10" />
              <div className="absolute bottom-6 left-8 z-20">
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">Ver productos <ArrowRight size={14} className="inline ml-1" /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 bg-surface/50 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Más Populares</h2>
              <p className="text-gray-400">Lo que más piden nuestros clientes el fin de semana.</p>
            </div>
            <Link href="/catalogo" className="text-gold font-medium hover:underline flex items-center gap-2">
              Ver todo el catálogo <ArrowRight size={16} />
            </Link>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="animate-spin text-gold" size={48} />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {products?.data?.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
              {products?.data?.length === 0 && (
                <div className="col-span-full py-20 text-center glass rounded-3xl">
                  <p className="text-gray-500 italic">No hay productos destacados en este momento.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
