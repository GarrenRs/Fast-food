import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, CustomerDetails, MenuItem, OrderMode, OrderState } from '../types';

const OrderContext = createContext<OrderState | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<OrderMode>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    tableNumber: '',
    notes: ''
  });

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: number, delta: number) => {
    setCart(prev => {
      return prev.map(i => {
        if (i.id === itemId) {
          const newQty = Math.max(0, i.quantity + delta);
          return { ...i, quantity: newQty };
        }
        return i;
      }).filter(i => i.quantity > 0);
    });
  };

  const updateCustomer = (details: Partial<CustomerDetails>) => {
    setCustomer(prev => ({ ...prev, ...details }));
  };

  const clearCart = () => {
    setCart([]);
    setCustomer({ name: '', phone: '', address: '', tableNumber: '', notes: '' });
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <OrderContext.Provider value={{
      mode,
      cart,
      customer,
      setMode,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateCustomer,
      clearCart,
      totalPrice,
      totalItems
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};