// seeder.js - run `npm run seed` to populate sample products + admin user
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  {
    name: 'Kurta Set',
    description: 'Comfortable Kurta Set for Occasions.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758626331/SS22R2_3_qekfy9.jpg'],
    price: 650.00,
    category: 'Fashion',
    brand: 'Biba',
    countInStock: 20
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758626072/cld-sample-5.jpg'],
    price: 599.00,
    category: 'Footwear',
    brand: 'RunCo',
    countInStock: 50
  },
   {
    name: 'Slippers',
    description: 'Lightweight Flats for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758626802/6-db-fkn-sp-6-trendy-feet-cream-original-imaheyayjyqchqzf_ajq8ir.jpg'],
    price: 399.00,
    category: 'Footwear',
    brand: 'Bata',
    countInStock: 50
  },
  {
    name: 'Perfume',
    description: 'Fragrancing Perfume For Body.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758627495/8763bbdf-51eb-41c2-9b3c-ae7462943056_oawemz.webp'],
    price: 159.00,
    category: 'Deoderands',
    brand: 'Wattagirl',
    countInStock: 50
  },
  {
    name: 'Watch',
    description: 'Lightweight Watch for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758627553/-original-imagqfwbnxsyfynq_o8zzyh.jpg'],
    price: 359.00,
    category: 'Electronics',
    brand: 'FastTrack',
    countInStock: 50
  },
  {
    name: 'Bangles',
    description: 'Lightweight Bangles for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758627685/bn6858a_a3jpzo.jpg'],
    price: 129.00,
    category: 'Jewellery',
    brand: 'Khalanjali',
    countInStock: 50
  },
  {
    name: 'Ring',
    description: 'Lightweight Ring for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758627811/il_1080xN.6082176438_5863_sr7tin.jpg'],
    price: 99.00,
    category: 'Jewellery',
    brand: 'Titan',
    countInStock: 50
  },
  {
    name: 'Chain',
    description: 'Lightweight Chain for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758627971/PD0218_2_pcu7rf.jpg'],
    price: 139.00,
    category: 'Jewellery',
    brand: 'GRT',
    countInStock: 50
  },
   {
    name: 'Baggy Jeans',
    description: 'Comfortable Jeans for Men.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629245/A1nAdgcS9wL_lkf5gk.jpg'],
    price: 699.00,
    category: 'Fashion',
    brand: 'Gucci',
    countInStock: 50
  },
   {
    name: 'Ear Pods',
    description: 'Comfortable Sound and Noise Cancellation.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629358/MUVY3_btlxkt.jpg'],
    price: 999.00,
    category: 'Electronics',
    brand: 'Boat',
    countInStock: 50
  },
   {
    name: 'Smart TV',
    description: 'Great Quality and Sound.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629454/my-uhd-4k-tv-ua75du7000kxxm-r-perspective-black-540886841_fco8lc.png'],
    price: 16000.00,
    category: 'Electronics',
    brand: 'LG',
    countInStock: 50
  },
   {
    name: 'Induction Stove',
    description: 'Induction Stove for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629553/Induction-Cooktop-GettyImages-1550758299-662f98618b154c4cb2e0d2dd73ad5872_kwtghi.jpg'],
    price: 1500.00,
    category: 'Kitchen Appliances',
    brand: 'Prestige',
    countInStock: 50
  }, {
    name: 'Sofa',
    description: 'Lightweight and Comfortable Sofa for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629655/2_d4ebe990-ef30-49f6-bef0-4abbf8b584fc_480x480_c4egxs.png'],
    price: 25000.00,
    category: 'Furniture',
    brand: 'Royal Oak',
    countInStock: 50
  },
   {
    name: 'Sunscreen',
    description: 'Spf proof Sunscreen for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629755/61ttYsNrcEL._UF1000_1000_QL80__hb3g91.jpg'],
    price: 249.00,
    category: 'Beauty',
    brand: 'Reginald',
    countInStock: 50
  },
   {
    name: 'Foundation',
    description: 'Foundation for everyday use.',
    images: ['https://res.cloudinary.com/dtwkzlf5a/image/upload/v1758629831/17_ffef8223-c0e0-4dc7-a68e-5206cbecd332_s6bwt4.png'],
    price: 289.00,
    category: 'Beauty',
    brand: 'Lakme',
    countInStock: 50
  }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    await User.deleteMany();
    await User.create({ name: 'Admin', email: 'admin@example.com', password: 'password', isAdmin: true });
    console.log('Seeding done');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
