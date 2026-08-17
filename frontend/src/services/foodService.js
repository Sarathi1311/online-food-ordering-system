import api from "./api";

export const getFoods = (params = {}) => api.get("/foods", { params }).then((r) => r.data);
export const getFoodById = (id) => api.get(`/foods/${id}`).then((r) => r.data);
export const createFood = (data) => api.post("/foods", data).then((r) => r.data);
export const updateFood = (id, data) => api.put(`/foods/${id}`, data).then((r) => r.data);
export const deleteFood = (id) => api.delete(`/foods/${id}`).then((r) => r.data);
