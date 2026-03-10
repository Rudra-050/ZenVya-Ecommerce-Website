import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../utils/auth';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    const result = loginUser(formData.email, formData.password);
    
    if (result.success) {
      login(result.user);
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8" style={{ background: 'linear-gradient(to bottom right, #dbeafe, #F8FAFC, #FFFFFF)' }}>
      {/* 
        Grid Container - Each component can move independently
        To reorder components: Change row-start-1, row-start-2, etc.
        To add gaps: Modify gap-6 (e.g., gap-2, gap-8, gap-12)
        To move horizontally: Add col-start-1 or change grid-cols-1 to grid-cols-2
      */}
      <div className="grid grid-cols-1 gap-6 max-w-md w-full">
        
        {/* Grid Item 1: Logo - Change row-start to move up/down */}
        <div className="text-center row-start-1">
          <div className="relative inline-block">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-3xl blur-xl opacity-30 animate-pulse" style={{ background: 'linear-gradient(to right, #2563EB, #60A5FA)' }}></div>
            
            {/* Logo container - enlarged and filled */}
            <div className="relative inline-flex items-center justify-center w-48 h-48 bg-white rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-300 overflow-hidden" style={{ borderWidth: '4px', borderColor: '#e2e8f0' }}>
              <img src="/logo.png" alt="ZenVya Logo" className="w-full h-full object-cover drop-shadow-lg" />
            </div>
          </div>
        </div>
        
        {/* Grid Item 2: Brand Name - Independent positioning */}
        <div className="text-center row-start-2">
          <h1 className="text-6xl font-black py-2 leading-tight">
            <span className="bg-gradient-to-r bg-clip-text text-transparent drop-shadow-sm" style={{ backgroundImage: 'linear-gradient(to right, #1E293B, #2563EB, #1E293B)' }}>
              ZenVya
            </span>
          </h1>
        </div>
        
        {/* Grid Item 3: Tagline - Independent positioning */}
        <div className="text-center row-start-3">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-px w-8" style={{ background: 'linear-gradient(to right, transparent, #10B981)' }}></div>
            <p className="font-bold text-lg tracking-wider uppercase" style={{ color: '#10B981' }}>
              Shop Smart. Live Zen.
            </p>
            <div className="h-px w-8" style={{ background: 'linear-gradient(to left, transparent, #10B981)' }}></div>
          </div>
          <p className="text-gray-600 text-sm">Welcome back! Please login to continue</p>
        </div>

        {/* Grid Item 4: Login Form - Independent positioning */}
        <div className="bg-white rounded-3xl shadow-xl p-8 row-start-4 border-beam" style={{ borderWidth: '1px', borderColor: '#e2e8f0' }}>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Login</h2>
          
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                style={{ '--tw-ring-color': '#10B981' }}
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                style={{ '--tw-ring-color': '#10B981' }}
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full text-white py-3 px-4 rounded-full font-semibold hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(to right, #10B981, #34d399)', '--tw-ring-color': '#10B981' }}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold transition-colors" style={{ color: '#10B981' }}>
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
