'use client';

import { useState } from 'react';

interface QuickPayOption {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export default function QuickPayment() {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const quickPayOptions: QuickPayOption[] = [
    { id: '1', name: 'Send Money', icon: '💸', color: 'from-blue-400 to-blue-600' },
    { id: '2', name: 'Pay Bills', icon: '📄', color: 'from-purple-400 to-purple-600' },
    { id: '3', name: 'Buy Insurance', icon: '🛡️', color: 'from-red-400 to-red-600' },
    { id: '4', name: 'Book Services', icon: '🔧', color: 'from-green-400 to-green-600' },
  ];

  async function handleClick(option: QuickPayOption) {
    try {
      setLoadingId(option.id);
      const res = await fetch('/api/quick-pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: option.id, name: option.name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'Request failed');
      alert(data.message || `${option.name} success`);
    } catch (err: any) {
      alert('Error: ' + (err?.message || String(err)));
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="animate-slideInUp">
      <h3 className="text-lg font-bold mb-3 text-gray-800">💰 Quick Pay</h3>
      <div className="grid grid-cols-2 gap-3">
        {quickPayOptions.map((option, index) => (
          <button
            key={option.id}
            onClick={() => handleClick(option)}
            disabled={loadingId === option.id}
            className={`animate-slideInLeft p-4 bg-gradient-to-br ${option.color} text-white rounded-lg hover:shadow-lg transform transition-all hover:scale-105 active:scale-95 disabled:opacity-60`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-3xl mb-2">{option.icon}</div>
            <p className="font-semibold text-sm">{option.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
