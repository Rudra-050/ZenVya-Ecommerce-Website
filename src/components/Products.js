import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState(null);
  
  const { addToCart } = useCart();
  const { theme } = useTheme();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showNotification(`${product.title} added to cart!`);
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 mx-auto mb-4" style={{ borderColor: theme.accent }}></div>
          <p className="font-medium" style={{ color: theme.textMuted }}>Loading amazing products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="rounded-2xl shadow-lg p-8 text-center max-w-md" style={{ backgroundColor: theme.cardBg, borderColor: theme.error, borderWidth: '1px' }}>
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold mb-2" style={{ color: theme.text }}>Oops!</h3>
          <p className="mb-4" style={{ color: theme.textMuted }}>{error}</p>
          <button
            onClick={loadProducts}
            className="px-6 py-3 text-white rounded-xl font-semibold transition-all shadow-lg"
            style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in">
          <div className="px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3" style={{ backgroundColor: theme.success, color: '#ffffff' }}>
            <span className="text-2xl">✓</span>
            <span className="font-medium">{notification}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="rounded-3xl shadow-lg p-6" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: theme.text }}>Our Products</h1>
            <p style={{ color: theme.textMuted }}>Discover amazing products at great prices</p>
          </div>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all placeholder-opacity-60"
              style={{ 
                backgroundColor: theme.hover,
                borderColor: theme.border,
                borderWidth: '1px',
                color: theme.text,
                '--placeholder-color': theme.textMuted
              }}
            />
            <style jsx>{`
              input::placeholder {
                color: ${theme.textMuted};
                opacity: 0.7;
              }
            `}</style>
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: theme.textMuted }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm" style={{ color: theme.textMuted }}>
            Showing <span className="font-semibold" style={{ color: theme.accent }}>{filteredProducts.length}</span> products
          </p>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl shadow-lg p-12 text-center" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2" style={{ color: theme.text }}>No products found</h3>
          <p style={{ color: theme.textMuted }}>Try adjusting your search terms</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-105"
              style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}
            >
              {/* Product Image */}
              <div className="relative h-64 flex items-center justify-center p-4 overflow-hidden" style={{ backgroundColor: theme.hover }}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold shadow-lg text-white" style={{ backgroundColor: theme.accent }}>
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="font-bold mb-2 line-clamp-2 h-14 text-base" style={{ color: theme.text }}>
                  {product.title}
                </h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center mr-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: i < Math.round(product.rating?.rate || 4) ? '#fbbf24' : '#d1d5db' }}>⭐</span>
                    ))}
                  </div>
                  <span className="text-sm font-bold" style={{ color: theme.text }}>
                    ({product.rating?.count || 0})
                  </span>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <span className="text-2xl font-bold" style={{ color: theme.text }}>
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="px-4 py-2 text-white rounded-full font-semibold hover:shadow-xl transition-all flex items-center space-x-2"
                    style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
                  >
                    <img src="/add.png" alt="Add" className="w-5 h-5 object-contain" style={{ filter: 'brightness(0) invert(1)' }} />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
