import Product from '../models/Product.js';
import axios from 'axios';

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Sync products from Fake Store API
export const syncProductsFromFakeStore = async (req, res) => {
  try {
    console.log('Fetching products from Fake Store API...');
    
    const response = await axios.get('https://fakestoreapi.com/products');
    const fakeStoreProducts = response.data;

    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const fakeProduct of fakeStoreProducts) {
      // Check if product exists by name (or create a unique identifier)
      const existingProduct = await Product.findOne({ 
        name: fakeProduct.title 
      });

      if (existingProduct) {
        // Update existing product
        existingProduct.price = fakeProduct.price;
        existingProduct.image = fakeProduct.image;
        existingProduct.description = fakeProduct.description;
        await existingProduct.save();
        updated++;
      } else {
        // Create new product
        await Product.create({
          name: fakeProduct.title,
          price: fakeProduct.price,
          image: fakeProduct.image,
          description: fakeProduct.description
        });
        created++;
      }
    }

    const totalProducts = await Product.countDocuments();

    res.status(200).json({
      message: 'Products synced successfully',
      stats: {
        fetched: fakeStoreProducts.length,
        created,
        updated,
        skipped,
        totalInDatabase: totalProducts
      }
    });
  } catch (error) {
    console.error('Error syncing products:', error);
    res.status(500).json({ 
      error: 'Failed to sync products from Fake Store API',
      details: error.message 
    });
  }
};

// Clear all products (use with caution)
export const clearAllProducts = async (req, res) => {
  try {
    const count = await Product.countDocuments();
    await Product.deleteMany({});
    
    res.status(200).json({
      message: 'All products cleared',
      deletedCount: count
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

