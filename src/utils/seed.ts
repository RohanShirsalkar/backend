import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import { Category, MenuItem } from '../models/Menu';
import { Floor, Table } from '../models/Restaurant';
import Order from '../models/Order';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log('📦 MongoDB Connected for Seeding...');

    // 1. Wipe existing data to start fresh (Optional but recommended for dev)
    console.log('Clearing old data...');
    await User.deleteMany();
    await Category.deleteMany();
    await MenuItem.deleteMany();
    await Floor.deleteMany();
    await Table.deleteMany();
    await Order.deleteMany();

    // 2. Seed Users
    console.log('Seeding Users...');
    const adminUser = await User.create({
      name: 'Super Admin',
      loginId: 'admin',
      password: 'admin123',
      role: 'admin',
      isActive: true
    });

    await User.create({
      name: 'Floor Manager',
      loginId: 'manager',
      password: 'manager123',
      role: 'manager',
      isActive: true
    });

    // 3. Seed Categories
    console.log('Seeding Categories...');
    const starters = await Category.create({ name: 'Starters', type: 'both', isActive: true });
    const mains = await Category.create({ name: 'Main Course', type: 'both', isActive: true });
    const breads = await Category.create({ name: 'Breads', type: 'veg', isActive: true });
    const beverages = await Category.create({ name: 'Beverages', type: 'veg', isActive: true });

    // 4. Seed Menu Items
    console.log('Seeding Menu Items...');
    await MenuItem.insertMany([
      { name: 'Paneer Tikka', categoryId: starters._id, price: 220, type: 'veg', isAvailable: true },
      { name: 'Chicken 65', categoryId: starters._id, price: 280, type: 'non-veg', isAvailable: true },
      { name: 'Butter Chicken', categoryId: mains._id, price: 350, type: 'non-veg', isAvailable: true },
      { name: 'Dal Makhani', categoryId: mains._id, price: 240, type: 'veg', isAvailable: true },
      { name: 'Garlic Naan', categoryId: breads._id, price: 60, type: 'veg', isAvailable: true },
      { name: 'Fresh Lime Soda', categoryId: beverages._id, price: 90, type: 'veg', isAvailable: true },
    ]);

    // 5. Seed Floors & Tables
    console.log('Seeding Floors and Tables...');
    const mainFloor = await Floor.create({ name: 'Main Floor', floorNumber: 1, totalTables: 6 });
    const terrace = await Floor.create({ name: 'Terrace', floorNumber: 2, totalTables: 4 });

    // Generate Tables for Main Floor (T1 to T6)
    const mainTables = Array.from({ length: 6 }).map((_, i) => ({
      tableNumber: `T${i + 1}`,
      floorId: mainFloor._id,
      status: 'open'
    }));

    // Generate Tables for Terrace (TR1 to TR4)
    const terraceTables = Array.from({ length: 4 }).map((_, i) => ({
      tableNumber: `TR${i + 1}`,
      floorId: terrace._id,
      status: 'open'
    }));

    await Table.insertMany([...mainTables, ...terraceTables]);

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Error seeding data: ${error}`);
    process.exit(1);
  }
};

seedDatabase();