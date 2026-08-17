import api from "./api";

export const getCart = () => api.get("/cart").then((r) => r.data);
export const addToCart = (foodId, quantity = 1) => api.post("/cart", { foodId, quantity }).then((r) => r.data);
export const updateCartItem = (itemId, quantity) => api.put(`/cart/${itemId}`, { quantity }).then((r) => r.data);
export const removeCartItem = (itemId) => api.delete(`/cart/${itemId}`).then((r) => r.data);
export const clearCart = () => api.delete("/cart").then((r) => r.data);
