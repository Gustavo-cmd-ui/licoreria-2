"use client";

import React, { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { io } from 'socket.io-client';
import { Package, Truck, CheckCircle, Clock, Loader2 } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

export default function DeliveryPage() {
  const queryClient = useQueryClient();
  const [socket, setSocket] = useState<any>(null);

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/api/orders`);
      return res.data;
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => {
      return axios.patch(`${API_URL}/api/orders/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    }
  });

  useEffect(() => {
    const s = io(API_URL);
    setSocket(s);

    s.on('new-order', (newOrder) => {
      queryClient.setQueryData(['orders'], (old: any) => [newOrder, ...old]);
    });

    s.on('order-updated', (updatedOrder) => {
      queryClient.setQueryData(['orders'], (old: any) => 
        old.map((o: any) => o.id === updatedOrder.id ? updatedOrder : o)
      );
    });

    return () => {
      s.disconnect();
    };
  }, [queryClient]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'PREPARING': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'SHIPPED': return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      case 'DELIVERED': return 'text-green-500 bg-green-500/10 border-green-500/20';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto min-h-screen">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Panel de <span className="gold-gradient">Repartidores</span></h1>
          <p className="text-gray-400">Gestiona los pedidos en tiempo real.</p>
        </div>
        <div className="flex items-center gap-2 bg-green-500/10 text-green-500 px-4 py-2 rounded-full border border-green-500/20 text-sm font-bold">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          En Línea
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 className="animate-spin text-gold" size={48} />
        </div>
      ) : (
        <div className="space-y-6">
          {orders?.map((order: any) => (
            <div key={order.id} className="glass rounded-3xl p-6 border border-white/5 hover:border-white/10 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* Info Cliente */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Package className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{order.user.name}</h3>
                    <p className="text-gray-500 text-sm">{new Date(order.createdAt).toLocaleTimeString()} - {order.type}</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-lg text-xs font-bold border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-3">
                  {order.status === 'PENDING' && (
                    <button 
                      onClick={() => updateMutation.mutate({ id: order.id, status: 'PREPARING' })}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all text-sm"
                    >
                      Empezar Preparación
                    </button>
                  )}
                  {order.status === 'PREPARING' && (
                    <button 
                      onClick={() => updateMutation.mutate({ id: order.id, status: 'SHIPPED' })}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold transition-all text-sm flex items-center gap-2"
                    >
                      <Truck size={18} />
                      Marcar en Camino
                    </button>
                  )}
                  {order.status === 'SHIPPED' && (
                    <button 
                      onClick={() => updateMutation.mutate({ id: order.id, status: 'DELIVERED' })}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold transition-all text-sm flex items-center gap-2"
                    >
                      <CheckCircle size={18} />
                      Marcar Entregado
                    </button>
                  )}
                  {order.status === 'DELIVERED' && (
                    <div className="text-green-500 font-bold text-sm bg-green-500/10 px-4 py-2 rounded-xl">
                      Completado ✓
                    </div>
                  )}
                </div>
              </div>
              
              {/* Resumen Productos */}
              <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4">
                 {order.items.map((item: any) => (
                   <div key={item.id} className="text-sm">
                     <span className="text-gray-400">{item.quantity}x</span> {item.product.name}
                   </div>
                 ))}
                 <div className="col-start-4 text-right font-bold text-gold">
                   Total: Bs. {order.total.toFixed(2)}
                 </div>
              </div>
            </div>
          ))}

          {orders?.length === 0 && (
            <div className="text-center py-24 glass rounded-3xl">
              <Clock className="mx-auto text-gray-700 mb-4" size={48} />
              <p className="text-gray-500">No hay pedidos pendientes por ahora.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
