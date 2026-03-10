import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Cart = () => {
  const { cart, total, removeFromCart, updateQuantity } = useCart();
  const { theme } = useTheme();

  const handleQuantityChange = (productId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity > 0) {
      updateQuantity(productId, newQuantity);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="rounded-3xl shadow-lg p-12 text-center max-w-md" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
          <div className="text-8xl mb-6">🛍</div>
          <h2 className="text-2xl font-bold mb-4" style={{ color: theme.text }}>Your cart is empty</h2>
          <p className="mb-6" style={{ color: theme.textMuted }}>
            Looks like you haven't added anything to your cart yet
          </p>
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 text-white rounded-xl font-semibold hover:shadow-xl transition-all shadow-lg"
            style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
          >
            <span>Start Shopping</span>
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl shadow-lg p-6" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: theme.text }}>Shopping Cart</h1>
        <p style={{ color: theme.textMuted }}>
          You have <span className="font-semibold" style={{ color: theme.accent }}>{cart.length}</span> items in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}
            >
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Product Image */}
                <div className="w-full sm:w-32 h-32 rounded-xl flex items-center justify-center p-4 flex-shrink-0" style={{ backgroundColor: theme.hover }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold mb-2 line-clamp-2" style={{ color: theme.text }}>
                        {item.title}
                      </h3>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: theme.hover, color: theme.accent }}>
                        {item.category}
                      </span>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 p-2 rounded-lg transition-colors"
                      style={{ color: theme.error }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.hover}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      title="Remove item"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium" style={{ color: theme.textMuted }}>Quantity:</span>
                      <div className="flex items-center rounded-xl" style={{ backgroundColor: theme.hover }}>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                          className="px-4 py-2 rounded-l-xl transition-colors font-bold"
                          style={{ color: theme.text }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.border}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          −
                        </button>
                        <span className="px-6 py-2 font-semibold min-w-[60px] text-center" style={{ color: theme.text }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                          className="px-4 py-2 rounded-r-xl transition-colors font-bold"
                          style={{ color: theme.text }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.border}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-sm mb-1" style={{ color: theme.textMuted }}>Price</p>
                      <p className="text-2xl font-bold" style={{ color: theme.accent }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-xs" style={{ color: theme.textMuted }}>
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl shadow-lg p-6 sticky top-24" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
            <h2 className="text-2xl font-bold mb-6" style={{ color: theme.text }}>Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between" style={{ color: theme.textMuted }}>
                <span>Subtotal</span>
                <span className="font-semibold" style={{ color: theme.text }}>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between" style={{ color: theme.textMuted }}>
                <span>Shipping</span>
                <span className="font-semibold" style={{ color: theme.success }}>FREE</span>
              </div>
              <div className="flex justify-between" style={{ color: theme.textMuted }}>
                <span>Tax (estimated)</span>
                <span className="font-semibold" style={{ color: theme.text }}>${(total * 0.1).toFixed(2)}</span>
              </div>
              
              <div className="border-t pt-4" style={{ borderColor: theme.border }}>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold" style={{ color: theme.text }}>Total</span>
                  <span className="text-3xl font-bold" style={{ color: theme.accent }}>
                    ${(total * 1.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              className="w-full text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all shadow-lg mb-4"
              style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
              onClick={() => alert('Checkout feature coming soon! 🎉')}
            >
              Proceed to Checkout
            </button>

            <Link
              to="/products"
              className="block text-center font-semibold transition-colors"
              style={{ color: theme.accent }}
            >
              ← Continue Shopping
            </Link>

            {/* Benefits */}
            <div className="mt-6 pt-6 border-t space-y-3" style={{ borderColor: theme.border }}>
              <div className="flex items-start space-x-3">
                <span className="text-xl" style={{ color: theme.success }}>✓</span>
                <p className="text-sm" style={{ color: theme.textMuted }}>Free shipping on all orders</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-xl" style={{ color: theme.success }}>✓</span>
                <p className="text-sm" style={{ color: theme.textMuted }}>Secure checkout</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-500 text-xl">✓</span>
                <p className="text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
