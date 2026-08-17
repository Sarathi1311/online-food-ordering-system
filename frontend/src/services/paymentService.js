import api from "./api";

export const createPayment = (orderId) => api.post("/payments/create", { orderId }).then((r) => r.data);
export const verifyPayment = (paymentId, success = true) =>
  api.post("/payments/verify", { paymentId, success }).then((r) => r.data);
