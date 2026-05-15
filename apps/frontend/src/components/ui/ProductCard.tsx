"use client";

import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { useCartStore } from '@/store';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';


interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    stock: number;
    category: { name: string };
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl overflow-hidden group hover:border-gold/50 transition-all shadow-xl"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-white/5 flex items-center justify-center text-gray-500 italic">
            Sin imagen
          </div>
        )}
        <div className="absolute top-4 left-4 bg-gold/90 text-night-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {product.category.name}
        </div>
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="bg-deep-red text-white px-4 py-2 rounded-xl font-bold text-sm tracking-widest uppercase">Agotado</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-gold transition-colors">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-gray-500 text-xs uppercase font-medium">Precio</span>
            <span className="text-2xl font-bold text-white">Bs. {product.price.toFixed(2)}</span>
          </div>
          
          <button 
            disabled={product.stock === 0}
            onClick={() => {
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image || undefined,
                quantity: 1
              });
              toast.success(`${product.name} añadido al carrito`);
            }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all transform hover:rotate-90 active:scale-95 shadow-lg ${product.stock === 0 ? 'bg-gray-800 text-gray-600 grayscale cursor-not-allowed' : 'bg-gold hover:bg-gold-hover text-night-black shadow-gold/20'}`}
          >

            <Plus size={24} strokeWidth={3} />
          </button>
        </div>
      </div>

    </motion.div>
  );
}
