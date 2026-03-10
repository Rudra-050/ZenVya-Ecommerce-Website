import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const { user, logout, sessionTime } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const menuItems = [
    { path: '/dashboard', icon: '/dashboard.png', label: 'Dashboard' },
    { path: '/products', icon: '/hanger.png', label: 'Products' },
    { path: '/cart', icon: '/shopping-cart.png', label: 'Cart', badge: getCartCount() },
    { path: '/profile', icon: '/profile.png', label: 'Profile' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: theme.bg }}>
      {/* Vertical Sidebar */}
      <aside 
        className={`fixed left-0 top-0 z-50 h-full transition-all duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 w-64 flex flex-col`}
        style={{ backgroundColor: theme.sidebar, borderRight: `1px solid ${theme.border}` }}
      >
        {/* Logo Section */}
        <div className="p-6 border-b" style={{ borderColor: theme.border }}>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-3 p-1">
              <img src="/logo.png" alt="ZenVya" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-2xl font-black text-center leading-tight" style={{ color: theme.text }}>
              ZenVya
            </h1>
            <p className="text-[10px] font-semibold tracking-widest mt-1" style={{ color: theme.accent }}>
              SHOP SMART. LIVE ZEN.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center px-4 py-3 rounded-xl transition-all relative group"
              style={{
                backgroundColor: isActive(item.path) ? theme.accent : 'transparent',
                color: isActive(item.path) ? '#ffffff' : theme.text,
              }}
              onMouseEnter={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.backgroundColor = theme.hover;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <img 
                src={item.icon} 
                alt={item.label}
                className="w-5 h-5 mr-3"
                style={{ 
                  filter: isActive(item.path) ? 'brightness(0) invert(1)' : 'none'
                }}
              />
              <span className="font-medium">{item.label}</span>
              {item.badge > 0 && (
                <span 
                  className="ml-auto text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  style={{ 
                    backgroundColor: isActive(item.path) ? 'rgba(255,255,255,0.3)' : theme.accent,
                    color: '#ffffff'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t space-y-3" style={{ borderColor: theme.border }}>
          {/* Session Timer */}
          <div 
            className="flex items-center justify-center space-x-2 px-3 py-2 rounded-lg text-xs"
            style={{ 
              backgroundColor: sessionTime < 60 ? '#ff4444' : theme.accent,
              color: '#ffffff'
            }}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold">{formatTime(sessionTime)}</span>
          </div>

          {/* User Profile */}
          <Link 
            to="/profile"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg transition-all"
            style={{ backgroundColor: theme.hover }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.border}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = theme.hover}
          >
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}dd)` }}
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ color: theme.text }}>{user?.name || 'User'}</p>
              <p className="text-xs" style={{ color: theme.textMuted }}>View Profile</p>
            </div>
          </Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 rounded-lg font-medium transition-all text-white"
            style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}dd)` }}
          >
            Logout
          </button>

          {/* Bottom Icons */}
          <div className="flex items-center justify-around pt-2">
            <button className="p-2 rounded-lg hover:bg-opacity-10 transition-all" style={{ color: theme.textMuted }}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-opacity-10 transition-all"
              style={{ color: theme.accent }}
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button className="p-2 rounded-lg hover:bg-opacity-10 transition-all" style={{ color: theme.textMuted }}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Top Bar */}
      <div 
        className="lg:hidden fixed top-0 right-0 left-0 z-30 px-4 py-3 flex items-center justify-between"
        style={{ backgroundColor: theme.sidebar, borderBottom: `1px solid ${theme.border}` }}
      >
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-lg"
          style={{ color: theme.text }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="text-lg font-black" style={{ color: theme.text }}>ZenVya</span>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg"
          style={{ color: theme.accent }}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
