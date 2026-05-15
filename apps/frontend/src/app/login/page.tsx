"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simular login
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-night-black">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass p-10 rounded-[40px] border border-white/5 relative z-10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-gold/20">
            <LogIn className="text-gold" size={32} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Bienvenido</h1>
          <p className="text-gray-400">Ingresa a tu cuenta de La Yapita</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400 ml-1">Email</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="tu@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-gold/50 focus:bg-white/10 transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400 ml-1">Contraseña</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-gold/50 focus:bg-white/10 transition-all"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm px-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 checked:bg-gold cursor-pointer" />
              <span className="text-gray-400 group-hover:text-gray-300 transition-colors">Recordarme</span>
            </label>
            <a href="#" className="text-gold hover:underline font-medium">¿Olvidaste tu contraseña?</a>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-gold hover:bg-gold-hover text-night-black py-4 rounded-2xl font-bold text-lg transition-all transform active:scale-[0.98] shadow-lg shadow-gold/20 flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={24} />
            ) : (
              <>Ingresar</>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-gray-400 text-sm">
          ¿No tienes una cuenta? <Link href="/register" className="text-gold font-bold hover:underline">Regístrate</Link>
        </div>
      </motion.div>
    </div>
  );
}
