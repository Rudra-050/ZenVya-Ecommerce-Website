// Cart utility functions

export const getCart = () => {
  try {
    const session = JSON.parse(localStorage.getItem('session'));
    if (!session) return [];
    
    const cartKey = `cart_${session.userId}`;
    return JSON.parse(localStorage.getItem(cartKey) || '[]');
  } catch (error) {
    return [];
  }
};

export const saveCart = (cart) => {
  try {
    const session = JSON.parse(localStorage.getItem('session'));
    if (!session) return false;
    
    const cartKey = `cart_${session.userId}`;
    localStorage.setItem(cartKey, JSON.stringify(cart));
    return true;
  } catch (error) {
    return false;
  }
};

export const addToCart = (product) => {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    // Item already in cart, increase quantity
    const updatedCart = cart.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    saveCart(updatedCart);
    return updatedCart;
  } else {
    // New item, add to cart
    const updatedCart = [...cart, { ...product, quantity: 1 }];
    saveCart(updatedCart);
    return updatedCart;
  }
};

export const removeFromCart = (productId) => {
  const cart = getCart();
  const updatedCart = cart.filter(item => item.id !== productId);
  saveCart(updatedCart);
  return updatedCart;
};

export const updateQuantity = (productId, quantity) => {
  const cart = getCart();
  if (quantity <= 0) {
    return removeFromCart(productId);
  }
  
  const updatedCart = cart.map(item =>
    item.id === productId ? { ...item, quantity } : item
  );
  saveCart(updatedCart);
  return updatedCart;
};

export const calculateTotal = (cart) => {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const clearCart = () => {
  try {
    const session = JSON.parse(localStorage.getItem('session'));
    if (!session) return false;
    
    const cartKey = `cart_${session.userId}`;
    localStorage.removeItem(cartKey);
    return true;
  } catch (error) {
    return false;
  }
};
