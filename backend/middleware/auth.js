import User from '../models/User.js';

// Middleware to get or create a mock user based on session
export const getUserSession = async (req, res, next) => {
  try {
    let sessionId = req.headers['x-session-id'] || req.body.sessionId || req.query.sessionId;
    
    let user;
    
    if (sessionId) {
      // Try to find existing user
      user = await User.findOne({ sessionId });
    }
    
    if (!user) {
      // Create new mock user
      user = await User.create({
        name: `Guest User ${Date.now()}`,
        email: ''
      });
    }
    
    // Attach user to request
    req.user = user;
    req.sessionId = user.sessionId;
    
    next();
  } catch (error) {
    console.error('Error in getUserSession:', error);
    res.status(500).json({ error: 'Failed to initialize user session' });
  }
};

// Optional: Middleware that doesn't create user if not found (for protected routes)
export const requireUser = async (req, res, next) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId || req.query.sessionId;
    
    if (!sessionId) {
      return res.status(401).json({ error: 'Session ID required' });
    }
    
    const user = await User.findOne({ sessionId });
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid session' });
    }
    
    req.user = user;
    req.sessionId = user.sessionId;
    
    next();
  } catch (error) {
    console.error('Error in requireUser:', error);
    res.status(500).json({ error: 'Failed to verify user session' });
  }
};

