import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FiCreditCard, FiCheckCircle } from "react-icons/fi";
import * as orderService from "../services/orderService";
import * as paymentService from "../services/paymentService";
import Loading from "../components/Loading";

const Payment = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await orderService.getOrderById(orderId);
        setOrder(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  const handlePay = async () => {
    setProcessing(true);
    try {
      const { payment, razorpayConfigured } = await paymentService.createPayment(orderId);
      // In production with real Razorpay keys, this is where you'd open the
      // Razorpay Checkout widget using window.Razorpay(options).open() and
      // call verifyPayment() inside its handler callback. Here we simulate
      // a successful test-mode payment for demo purposes.
      await new Promise((r) => setTimeout(r, 1200));
      await paymentService.verifyPayment(payment.paymentId, true);
      toast.success("Payment successful!");
      navigate(`/order-confirmation/${orderId}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Payment failed");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <Loading />;
  if (!order) return <p className="text-center py-16 text-gray-500">Order not found.</p>;

  return (
    <div className="page-container py-16 flex justify-center">
      <div className="card max-w-md w-full p-8 text-center">
        <FiCreditCard size={40} className="mx-auto text-primary mb-4" />
        <h1 className="text-xl font-bold mb-1">Complete your payment</h1>
        <p className="text-gray-500 text-sm mb-6">Order {order.orderId}</p>
        <p className="text-3xl font-bold mb-6">₹{order.totalAmount}</p>
        <p className="text-xs text-gray-400 mb-6">
          Test/mock payment mode — no real charge will be made. In production this connects to Razorpay Checkout.
        </p>
        <button onClick={handlePay} disabled={processing} className="btn-primary w-full flex items-center justify-center gap-2">
          {processing ? "Processing..." : <><FiCheckCircle /> Pay ₹{order.totalAmount}</>}
        </button>
      </div>
    </div>
  );
};

export default Payment;
