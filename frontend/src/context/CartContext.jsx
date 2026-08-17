import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import * as cartService from "../services/cartService";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [], subtotal: 0, deliveryFee: 0, tax: 0, discount: 0, total: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch (err) {
      // silent fail, cart is non-critical on load
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) refreshCart();
    else setCart({ items: [], subtotal: 0, deliveryFee: 0, tax: 0, discount: 0, total: 0 });
  }, [isAuthenticated, refreshCart]);

  const addItem = async (foodId, quantity = 1) => {
    try {
      const data = await cartService.addToCart(foodId, quantity);
      setCart(data);
      toast.success("Added to cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add item to cart");
    }
  };

  const updateItem = async (itemId, quantity) => {
    try {
      const data = await cartService.updateCartItem(itemId, quantity);
      setCart(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update cart");
    }
  };

  const removeItem = async (itemId) => {
    try {
      const data = await cartService.removeCartItem(itemId);
      setCart(data);
      toast.info("Item removed from cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not remove item");
    }
  };

  const clear = async () => {
    try {
      const data = await cartService.clearCart();
      setCart(data);
    } catch (err) {
      toast.error("Could not clear cart");
    }
  };

  return (
    <CartContext.Provider value={{ cart, loading, refreshCart, addItem, updateItem, removeItem, clear }}>
      {children}
    </CartContext.Provider>
  );
};
