import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Iniciando Súper Seed (Bolivia Edition) ---');

  // Limpiar base de datos
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // 1. Crear Usuario Admin
  await prisma.user.create({
    data: {
      email: 'admin@layapita.com',
      password: 'password123', // En producción usar hash
      name: 'Admin La Yapita',
      role: 'ADMIN',
      isVerified18: true
    }
  });

  // 2. Crear Categorías
  const catWhiskies = await prisma.category.create({ data: { name: 'Whiskies' } });
  const catCervezas = await prisma.category.create({ data: { name: 'Cervezas' } });
  const catVinos = await prisma.category.create({ data: { name: 'Vinos' } });
  const catSinganis = await prisma.category.create({ data: { name: 'Singanis' } });
  const catCombos = await prisma.category.create({ data: { name: 'Combos' } });

  const categories = [catWhiskies, catCervezas, catVinos, catSinganis, catCombos];

  // 3. Generar 15 productos por categoría (Total 75)
  for (const cat of categories) {
    console.log(`Generando productos para: ${cat.name}...`);
    
    for (let i = 1; i <= 15; i++) {
      let name = '';
      let price = 0;
      let img = '';

      // Lógica de nombres y precios por categoría (Precios en Bs.)
      if (cat.name === 'Whiskies') {
        const whiskies = ['Johnnie Walker Red', 'Johnnie Walker Black', 'Old Parr', 'Chivas Regal', 'Jack Daniels'];
        name = `${whiskies[i % 5]} ${i}`;
        price = 150 + (i * 20);
        img = 'https://images.unsplash.com/photo-1599490659223-915224cc68b5?w=500&q=80';
      } else if (cat.name === 'Cervezas') {
        const cervezas = ['Paceña 600ml', 'Huari 330ml', 'Corona Extra', 'Heineken', 'Stella Artois'];
        name = `${cervezas[i % 5]} (Pack ${i})`;
        price = 15 + (i * 5);
        img = 'https://images.unsplash.com/photo-1584225064785-c62a8b43d148?w=500&q=80';
      } else if (cat.name === 'Vinos') {
        const vinos = ['Kohlberg Tinto', 'Aranjuez Terruño', 'Campos de Solana', 'Tarija Reserva', 'Vino de la Casa'];
        name = `${vinos[i % 5]} Mod.${i}`;
        price = 45 + (i * 10);
        img = 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&q=80';
      } else if (cat.name === 'Singanis') {
        const singanis = ['Los Parrales Reserva', 'Casa Real Etiqueta Negra', 'Singani 63', 'San Pedro de Oro', 'Rujero'];
        name = `${singanis[i % 5]} Premium ${i}`;
        price = 80 + (i * 15);
        img = 'https://images.unsplash.com/photo-1569050278883-922007fe9d54?w=500&q=80';
      } else {
        name = `Combo Parrandero ${i}`;
        price = 120 + (i * 25);
        img = 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&q=80';
      }

      await prisma.product.create({
        data: {
          name,
          description: `Excelente selección de ${cat.name}. Calidad garantizada para tus eventos en Bolivia.`,
          price,
          stock: 20 + i,
          categoryId: cat.id,
          image: img
        }
      });
    }
  }

  console.log('--- Súper Seed Completado: 75 productos creados en Bs. ---');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
