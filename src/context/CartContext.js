import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCart, saveCart, addToCart as addToCartUtil, removeFromCart as removeFromCartUtil, updateQuantity as updateQuantityUtil, calculateTotal as calculateTotalUtil } from '../utils/cart';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = getCart();
    setCart(savedCart);
    setTotal(calculateTotalUtil(savedCart));
  }, []);

  useEffect(() => {
    // Update total whenever cart changes
    setTotal(calculateTotalUtil(cart));
  }, [cart]);

  const addToCart = (product) => {
    const updatedCart = addToCartUtil(product);
    setCart(updatedCart);
  };

  const removeFromCart = (productId) => {
    const updatedCart = removeFromCartUtil(productId);
    setCart(updatedCart);
  };

  const updateQuantity = (productId, quantity) => {
    const updatedCart = updateQuantityUtil(productId, quantity);
    setCart(updatedCart);
  };

  const clearCart = () => {
    setCart([]);
    saveCart([]);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cart,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
