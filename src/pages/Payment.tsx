// src/pages/Payment.tsx
import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || "");

const CheckoutForm: React.FC = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    try {
      console.log("Card submitted! Send to backend for processing...");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Card Details</label>
        <div className="border rounded-lg p-3">
          <CardElement options={{ style: { base: { fontSize: "16px" } } }} />
        </div>
      </div>

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
};

const Payment: React.FC = () => {
  return (
    <Elements stripe={stripePromise}>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-lg rounded-lg p-8">
          <div>
            <h2 className="text-2xl font-bold mb-6">Complete Your Payment</h2>
            <CheckoutForm />
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Premium Wireless Headphones</span>
                <span>$299.99</span>
              </div>
              <div className="flex justify-between">
                <span>Smart Fitness Watch</span>
                <span>$249.99</span>
              </div>
            </div>

            <div className="border-t mt-4 pt-4 space-y-2 text-gray-700 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>$549.98</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>$54.99</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>$604.97</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Elements>
  );
};

export default Payment;
