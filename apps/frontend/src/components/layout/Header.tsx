"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Menu, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store';
import CartSidebar from './CartSidebar';

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold gold-gradient tracking-tighter">
              LA YAPITA
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <Link href="/catalogo" className="hover:text-gold transition-colors">Catálogo</Link>
            <Link href="/catalogo?category=combos" className="hover:text-gold transition-colors">Combos</Link>
            <Link href="/delivery" className="hover:text-gold transition-colors">Delivery</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Search size={20} className="text-gray-300" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
            >
              <ShoppingCart size={20} className="text-gray-300" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-deep-red text-[10px] flex items-center justify-center rounded-full text-white font-bold">
                  {itemCount}
                </span>
              )}
            </button>
            <Link href="/login" className="flex items-center gap-2 bg-gold hover:bg-gold-hover text-night-black px-4 py-2 rounded-xl font-bold transition-all transform hover:scale-105">
              <User size={18} />
              <span className="hidden sm:inline">Ingresar</span>
            </Link>
          </div>
        </div>
      </motion.header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

