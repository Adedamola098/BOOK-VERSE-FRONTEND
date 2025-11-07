// src/context/CartContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

export const CartContext = createContext(); // ✅ Export context

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
      setCartCount(0);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart/');
      setCart(response.data.items || []);
      setCartCount(response.data.items?.length || 0);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (bookId, quantity = 1) => {
    try {
      await api.post('/cart/add/', { book_id: bookId, quantity });
      await fetchCart();
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      await api.post('/cart/remove/', { item_id: itemId });
      await fetchCart();
      return true;
    } catch (error) {
      console.error('Error removing from cart:', error);
      return false;
    }
  };

  const clearCart = () => {
    setCart([]);
    setCartCount(0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.book.price * item.quantity, 0);
  };

  const value = {
    cart,
    cartCount,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalPrice,
    fetchCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
