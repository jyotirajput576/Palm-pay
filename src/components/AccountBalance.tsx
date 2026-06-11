'use client';

import { useEffect, useState } from 'react';
import { formatRupees } from '@/lib/currency';

export default function AccountBalance({ balance }: { balance: number }) {
  const [displayBalance, setDisplayBalance] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = balance;
    const duration = 1500;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayBalance(end);
        clearInterval(timer);
      } else {
        setDisplayBalance(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [balance]);

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white transform transition-all hover:scale-105 hover:shadow-lg cursor-pointer">
        <p className="text-sm opacity-90 mb-2">Account Balance</p>
        <h2 className="text-4xl font-bold animate-slideInRight">
          {formatRupees(displayBalance)}
        </h2>
        <p className="text-xs opacity-75 mt-2">Available for payment</p>
      </div>
    </div>
  );
}
