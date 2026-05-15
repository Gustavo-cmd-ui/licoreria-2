"use client";

import React from 'react';
import { useStoreSettings } from '@/store/settings';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function AgeVerification() {
  const { isAgeVerified, verifyAge } = useStoreSettings();

  if (isAgeVerified) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-night-black z-[100] flex items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md glass p-10 rounded-3xl border-2 border-gold/30"
        >
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShieldAlert size={40} className="text-gold" />
          </div>
          
          <h2 className="text-3xl font-bold mb-4">Verificación de Edad</h2>
          <p className="text-gray-400 mb-10">
            Debes tener al menos <span className="text-white font-bold">18 años</span> para ingresar a este sitio y comprar bebidas alcohólicas. El consumo responsable es tu responsabilidad.
          </p>
          
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => verifyAge(true)}
              className="bg-gold hover:bg-gold-hover text-night-black py-4 rounded-2xl font-bold text-lg transition-all"
            >
              Soy mayor de 18 años
            </button>
            <button 
              onClick={() => window.location.href = "https://www.google.com"}
              className="text-gray-500 hover:text-white transition-colors text-sm"
            >
              Soy menor de edad (Salir)
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
