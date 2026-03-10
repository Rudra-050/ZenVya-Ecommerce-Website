import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const { user } = useAuth();
  const { getCartCount, total } = useCart();
  const { theme } = useTheme();

  const stats = [
    {
      icon: '/search.png',
      label: 'Browse Products',
      value: 'Explore',
      color: 'from-violet-500 to-purple-600',
      link: '/products'
    },
    {
      icon: '/shopping-cart.png',
      label: 'Cart Items',
      value: getCartCount(),
      color: 'from-blue-500 to-cyan-600',
      link: '/cart'
    },
    {
      icon: '/coins.png',
      label: 'Cart Total',
      value: `$${total.toFixed(2)}`,
      color: 'from-green-500 to-emerald-600',
      link: '/cart'
    },
    {
      icon: '/file-edit.png',
      label: 'My Profile',
      value: 'Edit',
      color: 'from-orange-500 to-red-600',
      link: '/profile'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner - Like Reference */}
      <div 
        className="rounded-3xl shadow-xl p-8 lg:p-12 overflow-hidden relative"
        style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-block">
              <span className="text-5xl mb-4">🦋</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black leading-tight" style={{ color: theme.text }}>
              Exclusive<br/>Spring Sale
            </h1>
            <p className="max-w-md" style={{ color: theme.textMuted }}>
              Welcome back, {user?.name}! 👋 Explore our amazing collection of products at unbeatable prices.
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-4 text-white rounded-full font-bold hover:shadow-xl transition-all"
              style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
            >
              Shop Now
            </Link>

            {/* Trust Badge */}
            <div className="flex items-center space-x-3 pt-4">
              <div className="rounded-2xl px-6 py-4 shadow-lg" style={{ backgroundColor: theme.hover, borderColor: theme.border, borderWidth: '1px' }}>
                <div className="flex items-center space-x-2">
                  <span className="text-3xl">💠</span>
                  <div>
                    <h3 className="font-bold" style={{ color: theme.text }}>Trusted Users</h3>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-xl" style={{ color: theme.accent }}>⭐</span>
                      ))}
                    </div>
                    <p className="text-xs" style={{ color: theme.textMuted }}>Over <strong>10K</strong> happy users all over the world</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Latest Product Cards */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold mb-4" style={{ color: theme.text }}>Latest Product</h3>
            {['Material 1', 'Material 2', 'Material 3'].map((item, idx) => (
              <div key={idx} className="rounded-2xl p-4 shadow-lg flex items-center space-x-4 hover:scale-105 transition-transform cursor-pointer" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}>
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl shadow-md">
                  {idx === 0 ? '👕' : idx === 1 ? '👖' : '👟'}
                </div>
                <div>
                  <h4 className="font-bold text-white">{ item}</h4>
                  <p className="text-sm text-white opacity-90">Lorem ipsum</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-4 right-4 opacity-20">
          <span className="text-6xl">🌺</span>
        </div>
      </div>

      {/* Quick Stats with 3D Glass Effect */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-6 justify-items-center">
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="icon-btn-wrapper"
            style={{
              perspective: '20em',
              transformStyle: 'preserve-3d',
              position: 'relative',
              width: '10em',
              height: '10em'
            }}
          >
            {/* Back Layer - Shadow/Depth */}
            <div 
              className="icon-btn-back"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})`,
                boxShadow: '0.4em -0.4em 0.6em hsla(223, 10%, 10%, 0.15)',
                transform: 'rotate(15deg)',
                transformOrigin: '100% 100%',
                transition: 'transform 0.3s cubic-bezier(0.83, 0, 0.17, 1)',
                willChange: 'transform'
              }}
            />
            
            {/* Front Layer - Glass Panel */}
            <div 
              className="icon-btn-front"
              style={{
                position: 'relative',
                borderRadius: '50%',
                width: '10em',
                height: '10em',
                padding: '1.5em',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                boxShadow: '0 0 0 0.1em rgba(255, 255, 255, 0.3) inset',
                backdropFilter: 'blur(0.75em)',
                WebkitBackdropFilter: 'blur(0.75em)',
                border: `1px solid ${theme.border}`,
                transformOrigin: '50% 50%',
                transition: 'transform 0.3s cubic-bezier(0.83, 0, 0.17, 1)',
                willChange: 'transform',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5em'
              }}
            >
              <div 
                className="rounded-full flex items-center justify-center shadow-lg backdrop-blur-md" 
                style={{ 
                  width: '3em',
                  height: '3em',
                  background: `linear-gradient(135deg, ${theme.accent}33, ${theme.accentHover}33)`,
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
                }}
              >
                <img src={stat.icon} alt={stat.label} className="object-contain" style={{ width: '1.5em', height: '1.5em', filter: 'brightness(0) invert(1)' }} />
              </div>
              <h3 className="text-xs font-medium text-center text-white opacity-90" style={{ lineHeight: '1.2' }}>{stat.label}</h3>
              <p className="text-lg font-bold text-white">{stat.value}</p>
            </div>
            
            {/* Label that appears on hover */}
            <div 
              className="icon-btn-label"
              style={{
                fontSize: '1em',
                fontWeight: '600',
                whiteSpace: 'nowrap',
                textAlign: 'center',
                lineHeight: 2,
                opacity: 0,
                position: 'absolute',
                top: '100%',
                right: 0,
                left: 0,
                transform: 'translateY(0)',
                transition: 'opacity 0.3s cubic-bezier(0.83, 0, 0.17, 1), transform 0.3s cubic-bezier(0.83, 0, 0.17, 1)',
                color: theme.text,
                marginTop: '0.5em',
                borderRadius: '5em'
              }}
            >
              Click to view →
            </div>
          </Link>
        ))}
      </div>

      {/* Featured Section */}
      <div className="rounded-3xl shadow-lg p-8" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
        <h2 className="text-2xl font-bold mb-6" style={{ color: theme.text }}>Frowrite stude</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Featured Card 1 */}
          <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all">
            <div className="absolute top-3 left-3 z-10">
              <span className="bg-violet-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                NEW
              </span>
            </div>
            <div className="bg-gradient-to-br from-violet-100 to-violet-200 p-8 h-48 flex items-center justify-center">
              <div className="text-6xl">💼</div>
            </div>
            <div className="p-4" style={{ backgroundColor: theme.cardBg }}>
              <h3 className="font-bold mb-1" style={{ color: theme.text }}>Airflex stude</h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>Your soft travel's pal</p>
              <p className="font-bold mt-2" style={{ color: theme.accent }}>from $18.99</p>
            </div>
          </div>

          {/* Featured Card 2 */}
          <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all">
            <div className="absolute top-3 left-3 z-10">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                HOT
              </span>
            </div>
            <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-8 h-48 flex items-center justify-center">
              <div className="text-6xl">📦</div>
            </div>
            <div className="p-4" style={{ backgroundColor: theme.cardBg }}>
              <h3 className="font-bold mb-1" style={{ color: theme.text }}>Laxly Bag Sitting</h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>$14434.69</p>
              <p className="font-bold mt-2" style={{ color: theme.accent }}>Great Deal!</p>
            </div>
          </div>

          {/* Featured Card 3 */}
          <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all">
            <div className="absolute top-3 left-3 z-10">
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                SALE
              </span>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-pink-200 p-8 h-48 flex items-center justify-center">
              <div className="text-6xl">📱</div>
            </div>
            <div className="p-4" style={{ backgroundColor: theme.cardBg }}>
              <h3 className="font-bold mb-1" style={{ color: theme.text }}>Value Staetghey</h3>
              <p className="text-sm" style={{ color: theme.textMuted }}>$119357.99</p>
              <p className="font-bold mt-2" style={{ color: theme.success }}>Best Seller</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 text-white rounded-xl font-semibold transition-all shadow-lg"
            style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
          >
            View All Products
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
