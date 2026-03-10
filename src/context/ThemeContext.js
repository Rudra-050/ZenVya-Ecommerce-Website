import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setIsDarkMode(savedTheme === 'dark');
  }, []);

  // Toggle theme and save preference
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  // Night Mode - Modern blue palette
  const darkTheme = {
    bg: '#0f172a',
    sidebar: '#1E293B',
    cardBg: '#1E293B',
    text: '#F8FAFC',
    textMuted: '#94a3b8',
    accent: '#10B981',
    accentHover: '#34d399',
    hover: '#334155',
    border: '#475569',
    success: '#10B981',
    warning: '#f59e0b',
    error: '#ef4444'
  };

  // Day Mode - Clean blue palette
  const lightTheme = {
    bg: '#F8FAFC',
    sidebar: '#FFFFFF',
    cardBg: '#FFFFFF',
    text: '#1E293B',
    textMuted: '#64748b',
    accent: '#10B981',
    accentHover: '#34d399',
    hover: '#f1f5f9',
    border: '#e2e8f0',
    success: '#10B981',
    warning: '#f59e0b',
    error: '#ef4444'
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
