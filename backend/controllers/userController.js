import User from '../models/User.js';
import CartItem from '../models/CartItem.js';

// Get or create user session
export const getOrCreateUser = async (req, res) => {
  try {
    const { sessionId } = req.body;
    
    let user;
    
    if (sessionId) {
      user = await User.findOne({ sessionId });
    }
    
    if (!user) {
      user = await User.create({
        name: `Guest User ${Date.now()}`,
        email: ''
      });
    }
    
    res.status(200).json({
      sessionId: user.sessionId,
      userId: user._id,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user profile
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.status(200).json({
      sessionId: user.sessionId,
      userId: user._id,
      name: user.name,
      email: user.email,
      lastActive: user.lastActive
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const sessionId = req.headers['x-session-id'] || req.body.sessionId;
    
    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID required' });
    }
    
    const user = await User.findOne({ sessionId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    if (name) user.name = name;
    if (email) user.email = email;
    
    await user.save();
    
    res.status(200).json({
      sessionId: user.sessionId,
      userId: user._id,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user's cart stats
export const getUserCartStats = async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.params.sessionId;
    
    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID required' });
    }
    
    const user = await User.findOne({ sessionId });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const cartItemCount = await CartItem.countDocuments({ userId: user._id });
    
    res.status(200).json({
      userId: user._id,
      cartItemCount,
      sessionId: user.sessionId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

