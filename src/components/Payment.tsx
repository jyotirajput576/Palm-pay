'use client';

import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function CheckoutForm({ clientSecret }: { clientSecret: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    const { error } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement)!,
      },
    });

    if (error) {
      alert(error.message);
      setProcessing(false);
    } else {
      setSuccess(true);
      setProcessing(false);
    }
  };

  if (success) {
    return (
      <div className="animate-slideInUp text-center py-8">
        <div className="text-6xl mb-4 animate-bounce-slow">🎉</div>
        <h3 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h3>
        <p className="text-gray-600">A confirmation has been sent to your email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fadeIn">
      <div className="p-4 border-2 border-gray-300 rounded-lg hover:border-cyan-500 transition-colors focus-within:border-cyan-500 bg-white/70 backdrop-blur-sm">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '18px',
                color: '#0f172a',
                '::placeholder': {
                  color: '#94a3b8',
                },
              },
              invalid: {
                color: '#e11d48',
              },
            },
          }}
        />
      </div>
      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transform transition-all hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(0,0,0,0.15)]"
      >
        {processing ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Processing...
          </span>
        ) : (
          '💳 Complete Secure Payment'
        )}
      </button>
      <p className="text-xs text-gray-500 mt-1">Powered by Stripe. Your card info is safe.</p>
    </form>
  );
}

export default function Payment({ amount, currency = 'inr' }: { amount: number; currency?: string }) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const createPaymentIntent = async () => {
    setLoading(true);
    console.log('creating payment intent', { amount, currency });
    const response = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, currency }),
    });
    const data = await response.json();
    console.log('payment intent response', data);
    if (data.error) {
      alert('Payment initialization failed: ' + data.error);
    } else if (data.clientSecret) {
      setClientSecret(data.clientSecret);
    }
    setLoading(false);
  };

  if (!clientSecret) {
    return (
      <div className="text-center space-y-4 animate-fadeIn">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6 rounded-xl shadow-lg text-white">
          <p className="text-gray-100 text-sm mb-2">Amount to be charged</p>
          <p className="text-4xl font-extrabold">₹{amount.toFixed(2)}</p>
        </div>
        <button
          onClick={createPaymentIntent}
          disabled={loading}
          className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl transform transition-all hover:scale-105 active:scale-95 disabled:opacity-50 hover:shadow-lg"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Creating Secure Session...
            </span>
          ) : (
            '🔐 Proceed to Secure Payment'
          )}
        </button>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm clientSecret={clientSecret} />
    </Elements>
  );
}