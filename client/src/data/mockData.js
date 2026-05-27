export const heroSlides = [
  {
    id: 'fresh-deals',
    title: 'Great Indian Sale',
    subtitle: 'Electronics, home, fashion and more at blockbuster prices',
    image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1800&q=80'
  },
  {
    id: 'devices',
    title: 'Upgrade your tech',
    subtitle: 'Headphones, laptops, speakers and smart devices',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1800&q=80'
  },
  {
    id: 'home',
    title: 'Refresh your home',
    subtitle: 'Furniture, kitchen essentials and home improvement picks',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1800&q=80'
  }
];

export const categories = [
  { id: 'electronics', name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80' },
  { id: 'fashion', name: 'Fashion', slug: 'fashion', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80' },
  { id: 'home-kitchen', name: 'Home & Kitchen', slug: 'home-kitchen', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=700&q=80' },
  { id: 'books', name: 'Books', slug: 'books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=80' },
  { id: 'beauty', name: 'Beauty', slug: 'beauty', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80' },
  { id: 'sports', name: 'Sports', slug: 'sports', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&q=80' },
  { id: 'toys', name: 'Toys & Games', slug: 'toys', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80' },
  { id: 'grocery', name: 'Grocery', slug: 'grocery', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80' }
];

export const products = [
  {
    id: 'p1',
    _id: 'p1',
    slug: 'sony-wh-1000xm5-wireless-headphones',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones with 30 Hours Battery Life',
    brand: 'Sony',
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80'],
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    stock: 3,
    rating: { average: 4.6, count: 12834 },
    isPrime: true,
    isSponsored: true,
    soldBy: 'ElectroHub India',
    description: ['Industry-leading noise cancellation powered by dual processors.', 'Crystal clear hands-free calling and multipoint Bluetooth pairing.', 'Lightweight comfort fit for long listening sessions.'],
    specifications: [{ key: 'Connectivity', value: 'Bluetooth 5.2' }, { key: 'Battery', value: 'Up to 30 hours' }, { key: 'Warranty', value: '1 year manufacturer warranty' }]
  },
  {
    id: 'p2',
    _id: 'p2',
    slug: 'apple-watch-series-9-gps',
    title: 'Apple Watch Series 9 GPS Smartwatch with Midnight Aluminium Case',
    brand: 'Apple',
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80'],
    price: 39900,
    originalPrice: 41900,
    discount: 5,
    stock: 18,
    rating: { average: 4.7, count: 8571 },
    isPrime: true,
    soldBy: 'Appario Retail',
    description: ['Always-On Retina display with advanced health sensors.', 'Crash Detection, fall detection, and emergency SOS.', 'Swimproof design with fitness and sleep tracking.'],
    specifications: [{ key: 'Display', value: 'Always-On Retina' }, { key: 'Case', value: '45mm aluminium' }, { key: 'Compatibility', value: 'iPhone XS or later' }]
  },
  {
    id: 'p3',
    _id: 'p3',
    slug: 'kindle-paperwhite-16gb',
    title: 'Kindle Paperwhite 16 GB with 6.8-inch Display and Adjustable Warm Light',
    brand: 'Amazon',
    category: 'books',
    images: ['https://images.unsplash.com/photo-1513185041617-8ab03f83d6c5?auto=format&fit=crop&w=800&q=80'],
    price: 13999,
    originalPrice: 16999,
    discount: 18,
    stock: 42,
    rating: { average: 4.5, count: 23145 },
    isPrime: true,
    soldBy: 'Amazon Devices',
    description: ['Flush-front design and glare-free display reads like paper.', 'Waterproof build for reading at the pool or beach.', 'Weeks of battery life on a single USB-C charge.'],
    specifications: [{ key: 'Storage', value: '16 GB' }, { key: 'Display', value: '6.8 inch, 300 ppi' }, { key: 'Waterproof', value: 'IPX8' }]
  },
  {
    id: 'p4',
    _id: 'p4',
    slug: 'instant-pot-duo-7-in-1',
    title: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker, 6 Litre, Stainless Steel',
    brand: 'Instant Pot',
    category: 'home-kitchen',
    images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80'],
    price: 8499,
    originalPrice: 12999,
    discount: 35,
    stock: 9,
    rating: { average: 4.4, count: 7640 },
    isPrime: true,
    soldBy: 'KitchenCloud',
    description: ['Pressure cooker, slow cooker, rice cooker, steamer, saute pan and warmer.', '13 customizable smart programs for everyday meals.', 'Food-grade stainless-steel inner pot.'],
    specifications: [{ key: 'Capacity', value: '6 L' }, { key: 'Material', value: 'Stainless steel' }, { key: 'Power', value: '1000 W' }]
  },
  {
    id: 'p5',
    _id: 'p5',
    slug: 'nike-revolution-running-shoes',
    title: 'Nike Revolution 7 Men Running Shoes, Lightweight Road Comfort',
    brand: 'Nike',
    category: 'fashion',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'],
    price: 3495,
    originalPrice: 4995,
    discount: 30,
    stock: 21,
    rating: { average: 4.2, count: 3682 },
    isPrime: false,
    soldBy: 'UrbanStep',
    description: ['Soft foam midsole cushions every stride.', 'Breathable upper keeps your feet cool.', 'Durable outsole pattern for reliable traction.'],
    specifications: [{ key: 'Closure', value: 'Lace-up' }, { key: 'Material', value: 'Mesh' }, { key: 'Ideal For', value: 'Road running' }]
  },
  {
    id: 'p6',
    _id: 'p6',
    slug: 'samsung-galaxy-s24-5g',
    title: 'Samsung Galaxy S24 5G AI Smartphone, 8 GB RAM, 256 GB Storage',
    brand: 'Samsung',
    category: 'electronics',
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80'],
    price: 74999,
    originalPrice: 89999,
    discount: 17,
    stock: 6,
    rating: { average: 4.4, count: 5142 },
    isPrime: true,
    soldBy: 'MobileMart',
    description: ['Galaxy AI features for search, notes and image editing.', 'Dynamic AMOLED display with flagship performance.', 'Pro-grade camera system with nightography.'],
    specifications: [{ key: 'RAM', value: '8 GB' }, { key: 'Storage', value: '256 GB' }, { key: 'Network', value: '5G' }]
  },
  {
    id: 'p7',
    _id: 'p7',
    slug: 'atomic-habits-paperback',
    title: 'Atomic Habits by James Clear, Paperback Edition',
    brand: 'Penguin Random House',
    category: 'books',
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80'],
    price: 399,
    originalPrice: 799,
    discount: 50,
    stock: 84,
    rating: { average: 4.8, count: 65722 },
    isPrime: true,
    soldBy: 'Book Bazaar',
    description: ['Practical framework for building good habits and breaking bad ones.', 'Real examples from athletes, artists, leaders and teams.', 'Readable, actionable and research-backed.'],
    specifications: [{ key: 'Language', value: 'English' }, { key: 'Pages', value: '320' }, { key: 'Format', value: 'Paperback' }]
  },
  {
    id: 'p8',
    _id: 'p8',
    slug: 'philips-air-fryer-xl',
    title: 'Philips Digital Air Fryer XL with Rapid Air Technology and Touch Panel',
    brand: 'Philips',
    category: 'home-kitchen',
    images: ['https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=800&q=80'],
    price: 10999,
    originalPrice: 15995,
    discount: 31,
    stock: 4,
    rating: { average: 4.3, count: 9432 },
    isPrime: true,
    soldBy: 'HomePrime',
    description: ['Fry, bake, grill and roast with up to 90% less fat.', 'Digital touch panel with preset cooking programs.', 'Dishwasher-safe removable basket.'],
    specifications: [{ key: 'Capacity', value: '6.2 L' }, { key: 'Power', value: '2000 W' }, { key: 'Controls', value: 'Digital touch' }]
  }
];

export const orderSamples = [
  {
    id: 'ORD-404-2026',
    placedAt: '2026-05-18',
    total: 30389,
    status: 'Delivered',
    deliveredAt: '2026-05-22',
    shipTo: 'Sk Arfat Ali',
    items: [products[0], products[6]]
  },
  {
    id: 'ORD-405-2026',
    placedAt: '2026-05-24',
    total: 8499,
    status: 'Arriving',
    deliveredAt: '2026-05-29',
    shipTo: 'Sk Arfat Ali',
    items: [products[3]]
  }
];

export const dashboardMetrics = {
  revenue: [
    { day: 'Mon', value: 42000 },
    { day: 'Tue', value: 55000 },
    { day: 'Wed', value: 61000 },
    { day: 'Thu', value: 48000 },
    { day: 'Fri', value: 81000 },
    { day: 'Sat', value: 95000 },
    { day: 'Sun', value: 104000 }
  ],
  categories: [
    { name: 'Electronics', value: 47 },
    { name: 'Home', value: 21 },
    { name: 'Fashion', value: 18 },
    { name: 'Books', value: 14 }
  ]
};
