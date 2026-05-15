"use client";

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { LayoutDashboard, ShoppingBag, Users, Plus, DollarSign, Loader2 } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '', price: '', stock: '', categoryId: '', description: '', image: ''
  });

  const { data: orders } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => (await axios.get(`${API_URL}/api/orders`)).data
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await axios.get(`${API_URL}/api/products/categories`)).data
  });

  const productMutation = useMutation({
    mutationFn: (data: any) => axios.post(`${API_URL}/api/products`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setShowForm(false);
      alert('Producto creado con éxito');
    }
  });

  const totalSales = orders?.reduce((acc: number, o: any) => acc + o.total, 0) || 0;

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Panel <span className="gold-gradient">Administrativo</span></h1>
          <p className="text-gray-400">Control total de inventario y finanzas.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-gold hover:bg-gold-hover text-night-black px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all transform hover:scale-105"
        >
          <Plus size={20} />
          Nuevo Producto
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="glass p-6 rounded-3xl border border-gold/10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold">
              <DollarSign />
            </div>
            <span className="text-sm text-gray-400 font-medium">Ventas Totales</span>
          </div>
          <p className="text-3xl font-bold">Bs. {totalSales.toFixed(2)}</p>
        </div>
        <div className="glass p-6 rounded-3xl border border-blue-500/10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <ShoppingBag />
            </div>
            <span className="text-sm text-gray-400 font-medium">Órdenes Activas</span>
          </div>
          <p className="text-3xl font-bold">{orders?.filter((o:any) => o.status !== 'DELIVERED').length || 0}</p>
        </div>
        <div className="glass p-6 rounded-3xl border border-deep-red/10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-deep-red/10 flex items-center justify-center text-deep-red">
              <Users />
            </div>
            <span className="text-sm text-gray-400 font-medium">Clientes</span>
          </div>
          <p className="text-3xl font-bold">--</p>
        </div>
      </div>

      {/* Formulario Nuevo Producto */}
      {showForm && (
        <div className="glass p-8 rounded-3xl mb-12 border border-gold/30 animate-in fade-in slide-in-from-top-4 duration-300">
          <h2 className="text-2xl font-bold mb-6">Agregar Botella al Stock</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              placeholder="Nombre del producto"
              className="bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold transition-all"
              onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            />
            <input 
              placeholder="Precio ($)"
              type="number"
              className="bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold transition-all"
              onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            />
            <select 
              className="bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold transition-all text-gray-400"
              onChange={(e) => setNewProduct({...newProduct, categoryId: e.target.value})}
            >
              <option value="">Seleccionar Categoría</option>
              {categories?.map((cat:any) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
            </select>
            <input 
              placeholder="Stock inicial"
              type="number"
              className="bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold transition-all"
              onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
            />
            <textarea 
              placeholder="Descripción"
              className="bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold transition-all md:col-span-2 h-32"
              onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-4 mt-8">
            <button onClick={() => setShowForm(false)} className="px-6 py-3 text-gray-500 hover:text-white transition-colors">Cancelar</button>
            <button 
              onClick={() => productMutation.mutate({
                ...newProduct, 
                price: parseFloat(newProduct.price), 
                stock: parseInt(newProduct.stock)
              })}
              className="bg-gold text-night-black px-8 py-3 rounded-xl font-bold hover:bg-gold-hover transition-all"
            >
              Guardar en Inventario
            </button>
          </div>
        </div>
      )}

      {/* Tabla pedidos recientes */}
      <h2 className="text-2xl font-bold mb-6">Historial de Órdenes</h2>
      <div className="glass rounded-3xl overflow-hidden border border-white/5">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-gray-400 text-sm uppercase">
             <tr>
               <th className="p-6">ID</th>
               <th className="p-6">Cliente</th>
               <th className="p-6">Estado</th>
               <th className="p-6 text-right">Total</th>
             </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {orders?.slice(0, 10).map((order:any) => (
              <tr key={order.id} className="hover:bg-white/5 transition-colors">
                <td className="p-6 font-mono text-xs text-gray-500">{order.id.slice(0,8)}...</td>
                <td className="p-6">{order.user.name}</td>
                <td className="p-6">
                  <span className="px-3 py-1 rounded-lg bg-white/10 text-xs font-bold">{order.status}</span>
                </td>
                <td className="p-6 text-right font-bold text-gold">Bs. {order.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
