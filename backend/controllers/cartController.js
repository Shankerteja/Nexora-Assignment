import CartItem from '../models/CartItem.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Get or create user from session
const getUserFromSession = async (sessionId) => {
  if (!sessionId) {
    // Create a new user if no session
    return await User.create({
      name: `Guest User ${Date.now()}`,
      email: ''
    });
  }
  
  let user = await User.findOne({ sessionId });
  if (!user) {
    user = await User.create({
      sessionId,
      name: `Guest User ${Date.now()}`,
      email: ''
    });
  }
  
  return user;
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const sessionId = req.headers['x-session-id'] || req.body.sessionId;

    if (!productId || !qty) {
      return res.status(400).json({ error: 'productId and qty are required' });
    }

    // Get or create user
    const user = await getUserFromSession(sessionId);

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if item already exists in user's cart
    let cartItem = await CartItem.findOne({ userId: user._id, productId });

    if (cartItem) {
      // Update quantity
      cartItem.qty += qty;
      await cartItem.save();
    } else {
      // Create new cart item
      cartItem = await CartItem.create({ userId: user._id, productId, qty });
    }

    res.status(201).json({ ...cartItem.toObject(), sessionId: user.sessionId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all cart items with product details
export const getCart = async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId;
    
    // Get or create user
    const user = await getUserFromSession(sessionId);
    
    // Get user's cart items
    const cartItems = await CartItem.find({ userId: user._id }).populate('productId');
    
    let total = 0;
    const items = cartItems.map(item => {
      const itemTotal = item.productId.price * item.qty;
      total += itemTotal;
      return {
        _id: item._id,
        product: item.productId,
        qty: item.qty,
        itemTotal: itemTotal
      };
    });

    res.status(200).json({
      items,
      total: parseFloat(total.toFixed(2)),
      sessionId: user.sessionId,
      userId: user._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    const sessionId = req.headers['x-session-id'] || req.query.sessionId;
    
    // Get user
    const user = await getUserFromSession(sessionId);
    
    // Find and delete cart item (ensure it belongs to user)
    const cartItem = await CartItem.findOneAndDelete({ 
      _id: id, 
      userId: user._id 
    });
    
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.status(200).json({ message: 'Item removed from cart', cartItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update cart item quantity
export const updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;
    const sessionId = req.headers['x-session-id'] || req.body.sessionId;

    if (!qty || qty < 1) {
      return res.status(400).json({ error: 'Valid quantity (>=1) is required' });
    }

    // Get user
    const user = await getUserFromSession(sessionId);
    
    // Update cart item (ensure it belongs to user)
    const cartItem = await CartItem.findOneAndUpdate(
      { _id: id, userId: user._id },
      { qty },
      { new: true }
    ).populate('productId');

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.status(200).json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Checkout
export const checkout = async (req, res) => {
  try {
    const { name, email } = req.body;
    const sessionId = req.headers['x-session-id'] || req.body.sessionId;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    // Get user
    const user = await getUserFromSession(sessionId);
    
    // Update user profile with checkout info
    user.name = name;
    user.email = email;
    await user.save();

    // Calculate total from user's cart
    const cartItemsData = await CartItem.find({ userId: user._id }).populate('productId');
    
    let total = 0;
    cartItemsData.forEach(item => {
      total += item.productId.price * item.qty;
    });

    const orderId = `ORDER-${Date.now()}-${user._id}`;
    const timestamp = new Date().toISOString();

    // Clear user's cart after checkout
    await CartItem.deleteMany({ userId: user._id });

    res.status(200).json({
      orderId,
      total: parseFloat(total.toFixed(2)),
      timestamp,
      name,
      email,
      userId: user._id,
      sessionId: user.sessionId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

