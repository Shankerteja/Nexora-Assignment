import { useState } from 'react';
import { removeFromCart, updateCartItem } from '../api/api';

const CartItem = ({ item, onUpdate }) => {
  const [qty, setQty] = useState(item.qty);
  const [loading, setLoading] = useState(false);

  const handleUpdateQty = async (newQty) => {
    if (newQty < 1) return;
    setLoading(true);
    try {
      await updateCartItem(item._id, newQty);
      setQty(newQty);
      onUpdate();
    } catch (error) {
      console.error('Error updating cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    setLoading(true);
    try {
      await removeFromCart(item._id);
      onUpdate();
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex flex-col md:flex-row items-center gap-4">
      <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-full h-full object-contain p-2"
        />
      </div>
      <div className="flex-grow min-w-0">
        <h3 className="font-semibold text-lg mb-1 truncate">{item.product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">${item.product.price}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleUpdateQty(qty - 1)}
            disabled={loading || qty <= 1}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            -
          </button>
          <span className="w-8 text-center font-semibold">{qty}</span>
          <button
            onClick={() => handleUpdateQty(qty + 1)}
            disabled={loading}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-8 h-8 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>
        <div className="text-right min-w-[80px]">
          <p className="font-bold text-lg">${item.itemTotal.toFixed(2)}</p>
        </div>
        <button
          onClick={handleRemove}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;

