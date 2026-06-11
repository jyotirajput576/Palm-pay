'use client';

import { usdToInr, formatRupees } from '@/lib/currency';

interface PaymentRecord {
  id: string;
  amount: number;
  date: string;
  merchant: string;
  status: 'completed' | 'pending' | 'failed';
}

export default function PaymentHistory() {
  const payments: PaymentRecord[] = [
    {
      id: '1',
      amount: 15.99,
      date: '2025-03-07',
      merchant: 'Coffee Shop',
      status: 'completed',
    },
    {
      id: '2',
      amount: 45.50,
      date: '2025-03-06',
      merchant: 'Grocery Store',
      status: 'completed',
    },
    {
      id: '3',
      amount: 22.30,
      date: '2025-03-05',
      merchant: 'Gas Station',
      status: 'completed',
    },
    {
      id: '4',
      amount: 8.99,
      date: '2025-03-04',
      merchant: 'Restaurant',
      status: 'completed',
    },
    {
      id: '5',
      amount: 12.00,
      date: '2025-03-03',
      merchant: 'Movie Theater',
      status: 'completed',
    },
  ];

  return (
    <div className="animate-fadeIn">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Payment History</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {payments.map((payment, index) => (
          <div
            key={payment.id}
            className="animate-slideInLeft p-4 bg-white border-l-4 border-blue-500 rounded-lg hover:shadow-md transform transition-all hover:translate-x-1 cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{payment.merchant}</p>
                <p className="text-xs text-gray-500">{payment.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-green-600">
                  {formatRupees(usdToInr(payment.amount))}
                </p>
                <span
                  className={`inline-block px-2 py-1 text-xs rounded-full ${
                    payment.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : payment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {payment.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
