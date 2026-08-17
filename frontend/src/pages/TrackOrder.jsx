import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import * as orderService from "../services/orderService";
import Loading from "../components/Loading";

const steps = ["Order Placed", "Order Confirmed", "Food Preparing", "Out for Delivery", "Delivered"];

const TrackOrder = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loading />;
  if (!order) return <p className="text-center py-16 text-gray-500">Order not found.</p>;

  const isCancelled = ["Cancelled", "Rejected"].includes(order.orderStatus);
  const currentIndex = steps.indexOf(order.orderStatus);

  return (
    <div className="page-container py-8 max-w-xl mx-auto">
      <div className="card p-6">
        <h1 className="text-xl font-bold mb-1">Track Order {order.orderId}</h1>
        <p className="text-sm text-gray-500 mb-8">Estimated delivery: {order.estimatedDeliveryTime}</p>

        {isCancelled ? (
          <div className="bg-red-50 text-red-600 rounded-xl p-4 text-center font-medium">
            This order was {order.orderStatus.toLowerCase()}.
          </div>
        ) : (
          <div className="space-y-0">
            {steps.map((step, idx) => {
              const done = idx <= currentIndex;
              const active = idx === currentIndex;
              return (
                <div key={step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        done ? "bg-primary text-white" : "bg-gray-200 text-gray-400"
                      } ${active ? "ring-4 ring-primary/20" : ""}`}
                    >
                      {done ? <FiCheck /> : idx + 1}
                    </div>
                    {idx < steps.length - 1 && (
                      <div className={`w-0.5 h-12 ${idx < currentIndex ? "bg-primary" : "bg-gray-200"}`} />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className={`font-medium ${done ? "text-gray-900" : "text-gray-400"}`}>{step}</p>
                    {active && <p className="text-xs text-primary mt-0.5">In progress</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
