import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Address from '../models/Address.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';
import Cart from '../models/Cart.js';
import Wishlist from '../models/Wishlist.js';
import Coupon from '../models/Coupon.js';
import Payment from '../models/Payment.js';

dotenv.config();

const image = {
  headphones: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80',
  watch: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80',
  kindle: 'https://images.unsplash.com/photo-1513185041617-8ab03f83d6c5?auto=format&fit=crop&w=800&q=80',
  cooker: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80',
  shoes: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
  phone: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
  book: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
  airfryer: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=800&q=80'
};

const categories = [
  ['Electronics', 'electronics', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80'],
  ['Fashion', 'fashion', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80'],
  ['Home & Kitchen', 'home-kitchen', 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=700&q=80'],
  ['Books', 'books', 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=80'],
  ['Beauty', 'beauty', 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80'],
  ['Sports', 'sports', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&q=80']
];

const productRows = [
  {
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones with 30 Hours Battery Life',
    brand: 'Sony',
    category: 'electronics',
    image: image.headphones,
    price: 29990,
    originalPrice: 34990,
    stock: 3,
    rating: { average: 4.6, count: 12834 },
    tags: ['headphones', 'wireless', 'noise cancelling', 'electronics'],
    description: ['Industry-leading noise cancellation powered by dual processors.', 'Crystal clear hands-free calling and multipoint Bluetooth pairing.', 'Lightweight comfort fit for long listening sessions.'],
    specifications: [{ key: 'Connectivity', value: 'Bluetooth 5.2' }, { key: 'Battery', value: 'Up to 30 hours' }]
  },
  {
    title: 'Apple Watch Series 9 GPS Smartwatch with Midnight Aluminium Case',
    brand: 'Apple',
    category: 'electronics',
    image: image.watch,
    price: 39900,
    originalPrice: 41900,
    stock: 18,
    rating: { average: 4.7, count: 8571 },
    tags: ['watch', 'smartwatch', 'apple'],
    description: ['Always-On Retina display with advanced health sensors.', 'Crash Detection, fall detection, and emergency SOS.', 'Swimproof design with fitness and sleep tracking.'],
    specifications: [{ key: 'Display', value: 'Always-On Retina' }, { key: 'Case', value: '45mm aluminium' }]
  },
  {
    title: 'Kindle Paperwhite 16 GB with 6.8-inch Display and Adjustable Warm Light',
    brand: 'Amazon',
    category: 'books',
    image: image.kindle,
    price: 13999,
    originalPrice: 16999,
    stock: 42,
    rating: { average: 4.5, count: 23145 },
    tags: ['kindle', 'ebook', 'reading'],
    description: ['Flush-front design and glare-free display reads like paper.', 'Waterproof build for reading at the pool or beach.', 'Weeks of battery life on a single USB-C charge.'],
    specifications: [{ key: 'Storage', value: '16 GB' }, { key: 'Display', value: '6.8 inch, 300 ppi' }]
  },
  {
    title: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker, 6 Litre, Stainless Steel',
    brand: 'Instant Pot',
    category: 'home-kitchen',
    image: image.cooker,
    price: 8499,
    originalPrice: 12999,
    stock: 9,
    rating: { average: 4.4, count: 7640 },
    tags: ['kitchen', 'pressure cooker', 'home'],
    description: ['Pressure cooker, slow cooker, rice cooker, steamer, saute pan and warmer.', '13 customizable smart programs for everyday meals.', 'Food-grade stainless-steel inner pot.'],
    specifications: [{ key: 'Capacity', value: '6 L' }, { key: 'Power', value: '1000 W' }]
  },
  {
    title: 'Nike Revolution 7 Men Running Shoes, Lightweight Road Comfort',
    brand: 'Nike',
    category: 'fashion',
    image: image.shoes,
    price: 3495,
    originalPrice: 4995,
    stock: 21,
    rating: { average: 4.2, count: 3682 },
    tags: ['shoes', 'running', 'fashion'],
    description: ['Soft foam midsole cushions every stride.', 'Breathable upper keeps your feet cool.', 'Durable outsole pattern for reliable traction.'],
    specifications: [{ key: 'Closure', value: 'Lace-up' }, { key: 'Material', value: 'Mesh' }]
  },
  {
    title: 'Samsung Galaxy S24 5G AI Smartphone, 8 GB RAM, 256 GB Storage',
    brand: 'Samsung',
    category: 'electronics',
    image: image.phone,
    price: 74999,
    originalPrice: 89999,
    stock: 6,
    rating: { average: 4.4, count: 5142 },
    tags: ['phone', '5g', 'android', 'electronics'],
    description: ['Galaxy AI features for search, notes and image editing.', 'Dynamic AMOLED display with flagship performance.', 'Pro-grade camera system with nightography.'],
    specifications: [{ key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '256 GB' }]
  },
  {
    title: 'Atomic Habits by James Clear, Paperback Edition',
    brand: 'Penguin Random House',
    category: 'books',
    image: image.book,
    price: 399,
    originalPrice: 799,
    stock: 84,
    rating: { average: 4.8, count: 65722 },
    tags: ['book', 'habits', 'self help'],
    description: ['Practical framework for building good habits and breaking bad ones.', 'Real examples from athletes, artists, leaders and teams.', 'Readable, actionable and research-backed.'],
    specifications: [{ key: 'Language', value: 'English' }, { key: 'Pages', value: '320' }]
  },
  {
    title: 'Philips Digital Air Fryer XL with Rapid Air Technology and Touch Panel',
    brand: 'Philips',
    category: 'home-kitchen',
    image: image.airfryer,
    price: 10999,
    originalPrice: 15995,
    stock: 4,
    rating: { average: 4.3, count: 9432 },
    tags: ['air fryer', 'kitchen', 'home'],
    description: ['Fry, bake, grill and roast with up to 90% less fat.', 'Digital touch panel with preset cooking programs.', 'Dishwasher-safe removable basket.'],
    specifications: [{ key: 'Capacity', value: '6.2 L' }, { key: 'Power', value: '2000 W' }]
  }
];

const seed = async () => {
  await connectDB();
  await Promise.all([User.deleteMany(), Category.deleteMany(), Product.deleteMany(), Address.deleteMany(), Order.deleteMany(), Review.deleteMany(), Cart.deleteMany(), Wishlist.deleteMany(), Coupon.deleteMany(), Payment.deleteMany()]);

  const [admin, seller, customer] = await User.create([
    { name: 'Admin User', email: 'admin@test.com', password: 'Admin@123', role: 'admin', isEmailVerified: true },
    { name: 'Seller User', email: 'seller@test.com', password: 'Seller@123', role: 'seller', isEmailVerified: true },
    { name: 'Customer User', email: 'user@test.com', password: 'User@123', role: 'customer', isEmailVerified: true, primeExpiry: new Date(Date.now() + 90 * 86400000) }
  ]);

  const createdCategories = await Category.create(categories.map(([name, slug, imageUrl]) => ({ name, slug, image: imageUrl })));
  const categoryBySlug = Object.fromEntries(createdCategories.map((category) => [category.slug, category]));

  const products = await Product.create(
    productRows.map((row, index) => ({
      title: row.title,
      description: row.description.join('\n'),
      brand: row.brand,
      category: categoryBySlug[row.category]._id,
      seller: seller._id,
      images: [{ url: row.image }],
      price: row.price,
      originalPrice: row.originalPrice,
      stock: row.stock,
      specifications: row.specifications,
      tags: row.tags,
      rating: row.rating,
      isPrime: index !== 4,
      isFeatured: index < 4,
      isApproved: true,
      status: 'active',
      returnPolicy: '7 days replacement',
      warranty: '1 year warranty',
      soldCount: 100 + index * 17
    }))
  );

  const address = await Address.create({
    user: customer._id,
    fullName: 'Customer User',
    phone: '9876543210',
    pinCode: '700001',
    line1: '221B Demo Street',
    area: 'Central Kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    country: 'India',
    type: 'home',
    isDefault: true
  });
  customer.addresses = [address._id];
  await customer.save();

  const wishlist = await Wishlist.create({ user: customer._id, name: 'Shopping List', products: products.slice(0, 2).map((product) => ({ product: product._id })) });
  customer.wishlistIds = [wishlist._id];
  await customer.save();

  await Cart.create({ user: customer._id, items: [{ product: products[0]._id, quantity: 1 }, { product: products[6]._id, quantity: 2 }] });

  const orderItems = products.slice(0, 2).map((product) => ({
    product: product._id,
    seller: seller._id,
    title: product.title,
    image: product.images[0].url,
    price: product.price,
    quantity: 1,
    status: 'delivered'
  }));
  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  await Order.create({
    user: customer._id,
    items: orderItems,
    shippingAddress: address._id,
    paymentMethod: 'UPI',
    paymentStatus: 'paid',
    subtotal,
    shippingCost: 0,
    discount: 0,
    tax: Math.round(subtotal * 0.05),
    total: subtotal + Math.round(subtotal * 0.05),
    orderStatus: 'delivered',
    expectedDelivery: new Date(Date.now() - 2 * 86400000),
    deliveredAt: new Date(Date.now() - 1 * 86400000)
  });

  await Review.create([
    { product: products[0]._id, user: customer._id, rating: 5, title: 'Excellent value and fast delivery', body: 'The product arrived earlier than promised and the build quality feels premium.', isVerifiedPurchase: true },
    { product: products[3]._id, user: customer._id, rating: 4, title: 'Works as described', body: 'Good packaging, reliable performance, and a very simple setup process.', isVerifiedPurchase: false }
  ]);

  await Coupon.create({ code: 'PRIME10', discountType: 'percent', value: 10, minOrderValue: 999, expiryDate: new Date(Date.now() + 60 * 86400000), usageLimit: 1000 });

  console.log(`Seeded ${products.length} products, ${createdCategories.length} categories, and test users.`);
  console.log('Admin: admin@test.com / Admin@123');
  console.log('Seller: seller@test.com / Seller@123');
  console.log('Customer: user@test.com / User@123');
  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
