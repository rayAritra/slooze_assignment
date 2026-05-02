import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  // Users
  const usersToCreate = [
    { email: 'admin_india@slooze.com', name: 'Admin India', role: 'ADMIN', country: 'INDIA' },
    { email: 'manager_india@slooze.com', name: 'Manager India', role: 'MANAGER', country: 'INDIA' },
    { email: 'member_india@slooze.com', name: 'Member India', role: 'MEMBER', country: 'INDIA' },
    { email: 'admin_america@slooze.com', name: 'Admin America', role: 'ADMIN', country: 'AMERICA' },
    { email: 'manager_america@slooze.com', name: 'Manager America', role: 'MANAGER', country: 'AMERICA' },
    { email: 'member_america@slooze.com', name: 'Member America', role: 'MEMBER', country: 'AMERICA' },
  ];

  for (const u of usersToCreate) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        name: u.name,
        password,
        role: u.role as any,
        country: u.country as any,
      },
    });
  }

  // Clear existing restaurants to avoid duplicates if re-running
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();

  // Restaurants
  await prisma.restaurant.create({
    data: {
      name: 'Spice Garden',
      cuisine: 'Indian',
      country: 'INDIA',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
      menuItems: {
        create: [
          { name: 'Chicken Tikka Masala', description: 'Creamy tomato curry with tender chicken pieces', price: 350, category: 'Main Course' },
          { name: 'Garlic Naan', description: 'Soft flatbread baked with fresh garlic and cilantro', price: 60, category: 'Breads' },
          { name: 'Samosa Chaat', description: 'Crushed samosas topped with yogurt, chutneys, and spices', price: 120, category: 'Starters' },
        ],
      },
    },
  });

  await prisma.restaurant.create({
    data: {
      name: 'Biryani House',
      cuisine: 'Indian',
      country: 'INDIA',
      imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      menuItems: {
        create: [
          { name: 'Hyderabadi Chicken Biryani', description: 'Aromatic basmati rice cooked with marinated chicken and spices', price: 400, category: 'Main Course' },
          { name: 'Mutton Kebabs', description: 'Minced mutton skewered and grilled to perfection', price: 300, category: 'Starters' },
          { name: 'Gulab Jamun', description: 'Deep fried milk solids soaked in sugar syrup', price: 100, category: 'Desserts' },
        ],
      },
    },
  });

  await prisma.restaurant.create({
    data: {
      name: 'Burger Palace',
      cuisine: 'American',
      country: 'AMERICA',
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      menuItems: {
        create: [
          { name: 'Classic Cheeseburger', description: 'Juicy beef patty with melted cheddar, lettuce, and tomato', price: 12.99, category: 'Burgers' },
          { name: 'Loaded Fries', description: 'Crispy fries topped with cheese sauce, bacon bits, and jalapeños', price: 8.50, category: 'Sides' },
          { name: 'Vanilla Milkshake', description: 'Thick and creamy hand-spun milkshake', price: 5.99, category: 'Beverages' },
        ],
      },
    },
  });

  await prisma.restaurant.create({
    data: {
      name: 'The Diner',
      cuisine: 'American',
      country: 'AMERICA',
      imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      menuItems: {
        create: [
          { name: 'Pancakes & Syrup', description: 'Stack of fluffy buttermilk pancakes with maple syrup', price: 10.00, category: 'Breakfast' },
          { name: 'Club Sandwich', description: 'Triple decker sandwich with turkey, bacon, lettuce, and mayo', price: 14.50, category: 'Mains' },
          { name: 'Apple Pie', description: 'Traditional homemade apple pie with a flaky crust', price: 6.50, category: 'Desserts' },
        ],
      },
    },
  });

  console.log('Database seeded with V2 data!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
