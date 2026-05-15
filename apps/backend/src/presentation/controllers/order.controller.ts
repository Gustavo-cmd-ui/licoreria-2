import { Request, Response } from 'express';
import { prisma } from 'database';
import { io } from '../../index';
import logger from '../../infrastructure/logger';

export const createOrder = async (req: Request, res: Response) => {
  const { userId, items, type, address, paymentMethod, deliveryFee } = req.body;

  try {
    // START ATOMIC TRANSACTION
    const result = await prisma.$transaction(async (tx: any) => {
      let total = deliveryFee || 0;
      const orderItemsToCreate = [];

      // 1. Fetch all products in one go for security and performance
      const productIds = items.map((item: any) => item.id);
      const dbProducts = await tx.product.findMany({
        where: { id: { in: productIds } }
      });

      // 2. Validate Stock & Calculate Total using DB Prices
      for (const item of items) {
        const product = dbProducts.find((p: any) => p.id === item.id);

        if (!product) {
          throw new Error(`Producto no encontrado: ${item.id}`);
        }

        if (product.stock < item.quantity) {
          throw new Error(`Stock insuficiente para: ${product.name}`);
        }

        // Use the price from the database, NOT from the request
        const itemPrice = product.price;
        total += itemPrice * item.quantity;

        // Prepare order items
        orderItemsToCreate.push({
          productId: product.id,
          quantity: item.quantity,
          price: itemPrice, // Historical price at time of sale
        });

        // 3. Decrease Stock
        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } }
        });
      }

      // 4. Create Order
      const order = await tx.order.create({
        data: {
          userId,
          type,
          address,
          paymentMethod,
          deliveryFee,
          total,
          status: 'PENDING',
          items: {
            create: orderItemsToCreate,
          },
        },
        include: {
          items: { include: { product: true } },
          user: { select: { name: true } }
        }
      });

      return order;
    });

    logger.info(`Nueva orden creada: ${result.id} por usuario ${userId}`);
    io.emit('new-order', result);
    res.status(201).json(result);

  } catch (error: any) {
    logger.error(`Error al crear orden: ${error.message}`);
    res.status(400).json({ error: error.message });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const userRole = (req as any).user?.role;

  try {
    const currentOrder = await prisma.order.findUnique({ where: { id } });
    if (!currentOrder) throw new Error('Orden no encontrada');

    // Business Rules: Status transition validation
    const allowedTransitions: Record<string, string[]> = {
      'PENDING': ['CONFIRMED', 'CANCELLED'],
      'CONFIRMED': ['PREPARING', 'CANCELLED'],
      'PREPARING': ['SHIPPED', 'CANCELLED'],
      'SHIPPED': ['DELIVERED'],
      'DELIVERED': [],
      'CANCELLED': []
    };

    if (!allowedTransitions[currentOrder.status].includes(status)) {
      throw new Error(`Transición de estado no permitida: ${currentOrder.status} -> ${status}`);
    }

    // Role restrictions
    if (userRole === 'DRIVER') {
      const driverAllowed = ['SHIPPED', 'DELIVERED'];
      if (!driverAllowed.includes(status)) {
        throw new Error('Los repartidores solo pueden marcar pedidos como "En Camino" o "Entregado"');
      }
    } else if (userRole !== 'ADMIN') {
      throw new Error('No tienes permisos para cambiar el estado de la orden');
    }

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: { user: { select: { name: true } } }
    });

    logger.info(`Orden ${id} cambiada a ${status} por ${userRole}`);
    io.emit('order-updated', order);
    res.json(order);
  } catch (error: any) {
    res.status(403).json({ error: error.message });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: { include: { product: true } },
        user: { select: { name: true, email: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const totalRevenue = await prisma.order.aggregate({
      _sum: { total: true },
      where: { status: 'DELIVERED' }
    });

    const topProducts = await prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5
    });

    res.json({
      revenue: totalRevenue._sum.total || 0,
      topProducts
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
