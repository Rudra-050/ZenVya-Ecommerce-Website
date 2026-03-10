import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { updateUserProfile } from '../utils/auth';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);

    // Validation
    if (!formData.name || !formData.email) {
      setMessage({ type: 'error', text: 'Name and email are required' });
      setLoading(false);
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      setLoading(false);
      return;
    }

    if (formData.password && formData.password.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      setLoading(false);
      return;
    }

    const updateData = {
      name: formData.name,
      email: formData.email
    };

    if (formData.password) {
      updateData.password = formData.password;
    }

    const result = updateUserProfile(updateData);
    
    if (result.success) {
      updateUser({ name: formData.name, email: formData.email });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
      setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
    } else {
      setMessage({ type: 'error', text: result.message });
    }
    
    setLoading(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      password: '',
      confirmPassword: ''
    });
    setMessage({ type: '', text: '' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="rounded-3xl shadow-2xl p-8 text-white" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}>
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-5xl">
            {user?.name?.charAt(0).toUpperCase() || '👤'}
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">My Profile</h1>
            <p className="opacity-90">Manage your account information</p>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="rounded-3xl shadow-lg p-8" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
        {message.text && (
          <div className="mb-6 p-4 rounded-xl border" style={{
            backgroundColor: message.type === 'success' ? `${theme.success}20` : `${theme.error}20`,
            borderColor: message.type === 'success' ? theme.success : theme.error,
            color: message.type === 'success' ? theme.success : theme.error
          }}>
            <div className="flex items-center space-x-2">
              <span className="text-xl">{message.type === 'success' ? '✓' : '⚠'}</span>
              <span className="font-medium">{message.text}</span>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Account Information</h2>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-6 py-2 text-white rounded-xl font-semibold hover:shadow-xl transition-all shadow-md flex items-center space-x-2"
              style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>Edit Profile</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: theme.textMuted }}>
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all"
              style={{
                backgroundColor: isEditing ? theme.hover : theme.bg,
                borderColor: theme.border,
                borderWidth: '1px',
                color: theme.text
              }}
              placeholder="Your full name"
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: theme.textMuted }}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all"
              style={{
                backgroundColor: isEditing ? theme.hover : theme.bg,
                borderColor: theme.border,
                borderWidth: '1px',
                color: theme.text
              }}
              placeholder="your@email.com"
            />
          </div>

          {isEditing && (
            <>
              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: theme.textMuted }}>
                  New Password <span className="text-xs" style={{ color: theme.textMuted }}>(leave blank to keep current)</span>
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all"
                  style={{
                    backgroundColor: theme.hover,
                    borderColor: theme.border,
                    borderWidth: '1px',
                    color: theme.text
                  }}
                  placeholder="••••••••"
                />
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2" style={{ color: theme.textMuted }}>
                  Confirm New Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all"
                  style={{
                    backgroundColor: theme.hover,
                    borderColor: theme.border,
                    borderWidth: '1px',
                    color: theme.text
                  }}
                  placeholder="••••••••"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 py-3 px-6 rounded-xl font-semibold transition-all"
                  style={{ backgroundColor: theme.hover, color: theme.text }}
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </form>
      </div>

      {/* Account Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl shadow-lg p-6" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg" style={{ background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentHover})` }}>
              👤
            </div>
            <div>
              <p className="text-sm" style={{ color: theme.textMuted }}>Account Type</p>
              <p className="text-xl font-bold" style={{ color: theme.text }}>Premium</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl shadow-lg p-6" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg" style={{ background: `linear-gradient(135deg, ${theme.success}, ${theme.success}dd)` }}>
              📦
            </div>
            <div>
              <p className="text-sm" style={{ color: theme.textMuted }}>Total Orders</p>
              <p className="text-xl font-bold" style={{ color: theme.text }}>Coming Soon</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl shadow-lg p-6" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, borderWidth: '1px' }}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg" style={{ background: `linear-gradient(135deg, ${theme.warning}, ${theme.warning}dd)` }}>
              ⭐
            </div>
            <div>
              <p className="text-sm" style={{ color: theme.textMuted }}>Member Since</p>
              <p className="text-xl font-bold" style={{ color: theme.text }}>2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
