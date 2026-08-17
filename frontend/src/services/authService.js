import api from "./api";

export const register = (data) => api.post("/auth/register", data).then((r) => r.data);
export const login = (data) => api.post("/auth/login", data).then((r) => r.data);
export const getMe = () => api.get("/auth/me").then((r) => r.data);
export const logout = () => api.post("/auth/logout").then((r) => r.data);
export const updateProfile = (data) => api.put("/users/profile", data).then((r) => r.data);
export const getFavorites = () => api.get("/users/favorites").then((r) => r.data);
export const addFavorite = (id) => api.post(`/users/favorites/${id}`).then((r) => r.data);
export const removeFavorite = (id) => api.delete(`/users/favorites/${id}`).then((r) => r.data);
