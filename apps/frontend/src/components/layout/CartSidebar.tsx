"use client";

import React from 'react';
import { useCartStore } from '@/store';
import { X, ShoppingBag, Trash2, MapPin, CreditCard, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useStoreSettings } from '@/store/settings';

export default function CartSidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { items, removeItem, total, clearCart } = useCartStore();
  const { isOpen: isStoreOpen } = useStoreSettings();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-night-black border-l border-white/10 z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-gold" />
                <h2 className="text-xl font-bold">Tu Carrito</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-gray-600" />
                  </div>
                  <p className="text-gray-500">Tu carrito está vacío.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl bg-white/5 overflow-hidden flex-shrink-0">
                      {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-sm mb-1">{item.name}</h3>
                      <p className="text-gold text-sm font-bold">${item.price.toFixed(2)} x {item.quantity}</p>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-600 hover:text-deep-red transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-surface/50">
                <div className="space-y-4 mb-6">
                  {/* Address */}
                  <div>
                    <label className="text-xs text-gray-500 uppercase font-bold flex items-center gap-2 mb-2">
                       <MapPin size={12} /> Dirección de entrega
                    </label>
                    <input 
                      id="address-input"
                      placeholder="Calle, Número, Departamento"
                      className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold text-sm"
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="text-xs text-gray-500 uppercase font-bold flex items-center gap-2 mb-2">
                       <CreditCard size={12} /> Método de pago
                    </label>
                    <select 
                      id="payment-method"
                      className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold text-sm text-gray-400"
                    >
                      <option value="CASH">Efectivo contra entrega</option>
                      <option value="TRANSFER">Transferencia bancaria</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-400">Total a pagar</span>
                  <span className="text-3xl font-bold text-white">${total().toFixed(2)}</span>
                </div>
                
                <div className="space-y-3">
                  {!isStoreOpen() ? (
                    <div className="bg-deep-red/10 border border-deep-red/20 p-4 rounded-2xl flex items-center gap-3 text-deep-red">
                       <Clock size={20} />
                       <span className="text-sm font-bold">Cerrado por ahora. Abrimos a las 10:00 AM.</span>
                    </div>
                  ) : (
                    <button 
                      onClick={async () => {
                        try {
                          const address = (document.getElementById('address-input') as HTMLInputElement)?.value;
                          if (!address) return alert('Por favor ingresa una dirección.');

                          const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
                          await axios.post(`${API_URL}/api/orders`, {
                            userId: 'dummy-user-id', 
                            type: 'DELIVERY',
                            address,
                            paymentMethod: (document.getElementById('payment-method') as HTMLSelectElement)?.value,
                            total: total(),
                            items: items
                          });
                          alert('¡Pedido realizado con éxito! Un repartidor lo tomará pronto.');
                          clearCart();
                          onClose();
                        } catch (err: any) {
                          alert(`Error: ${err.response?.data?.error || 'No se pudo procesar el pedido'}`);
                        }
                      }}
                      className="w-full bg-gold hover:bg-gold-hover text-night-black py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-gold/20"
                    >
                      Finalizar Compra
                    </button>
                  )}
                  <button 
                    onClick={() => clearCart()}
                    className="w-full py-3 text-gray-500 hover:text-white transition-colors text-sm font-medium"
                  >
                    Vaciar Carrito
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
