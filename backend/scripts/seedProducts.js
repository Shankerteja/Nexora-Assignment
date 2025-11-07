import mongoose from 'mongoose';
import dotenv from 'dotenv';
import axios from 'axios';
import Product from '../models/Product.js';
import connectDB from '../config/db.js';

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Fetch products from Fake Store API
    const response = await axios.get('https://fakestoreapi.com/products');
    const products = response.data;

    // Map Fake Store API products to our schema
    const mappedProducts = products.map(product => ({
      name: product.title,
      price: product.price,
      image: product.image,
      description: product.description
    }));

    // Insert products
    await Product.insertMany(mappedProducts);
    console.log(`Successfully seeded ${mappedProducts.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

