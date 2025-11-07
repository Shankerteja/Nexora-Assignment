import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Products from './pages/Products';
import Cart from './pages/Cart';
import { getOrCreateUser } from './api/api';
import { getSessionId, setSessionId } from './utils/sessionManager';

function App() {
  // Initialize user session on app load
  useEffect(() => {
    const initializeSession = async () => {
      try {
        const existingSessionId = getSessionId();
        
        // Always call getOrCreateUser - it will use existing session or create new one
        const response = await getOrCreateUser();
        
        if (response.data.sessionId) {
          setSessionId(response.data.sessionId);
        }
      } catch (error) {
        console.error('Error initializing session:', error);
        // If there's an error, try to create a fresh session
        try {
          const response = await getOrCreateUser();
          if (response.data.sessionId) {
            setSessionId(response.data.sessionId);
          }
        } catch (retryError) {
          console.error('Error creating new session:', retryError);
        }
      }
    };

    initializeSession();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-md sticky top-0 z-40">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="text-2xl font-bold text-blue-600">
                🛍️ Mock E-Commerce
              </Link>
              <div className="flex items-center gap-6">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  Products
                </Link>
                <Link
                  to="/cart"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  Cart
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

