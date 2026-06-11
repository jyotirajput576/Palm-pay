'use client';

import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  discount: number;
  icon: string;
  rating: number;
}

export default function ShoppingSection() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const products: Product[] = [
    {
      id: '1',
      name: 'Mobile Recharge',
      category: 'Utilities',
      price: 299,
      discount: 5,
      icon: '📱',
      rating: 4.8,
    },
    {
      id: '2',
      name: 'Electricity Bill',
      category: 'Utilities',
      price: 1200,
      discount: 2,
      icon: '💡',
      rating: 4.6,
    },
    {
      id: '3',
      name: 'Flight Tickets',
      category: 'Travel',
      price: 5000,
      discount: 15,
      icon: '✈️',
      rating: 4.7,
    },
    {
      id: '4',
      name: 'Movie Tickets',
      category: 'Entertainment',
      price: 180,
      discount: 20,
      icon: '🎬',
      rating: 4.5,
    },
    {
      id: '5',
      name: 'Hotel Booking',
      category: 'Travel',
      price: 3500,
      discount: 12,
      icon: '🏨',
      rating: 4.9,
    },
    {
      id: '6',
      name: 'Shopping Voucher',
      category: 'Shopping',
      price: 2000,
      discount: 10,
      icon: '🛍️',
      rating: 4.4,
    },
  ];

  return (
    <div className="animate-fadeIn">
      <h3 className="text-xl font-bold mb-4 text-gray-800">🛒 Shop & Save</h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {products.map((product, index) => {
          const discountedPrice = product.price - (product.price * product.discount) / 100;
          return (
            <div
              key={product.id}
              className="animate-slideInUp p-3 bg-white border-2 border-gray-200 rounded-lg hover:shadow-lg hover:border-blue-500 transform transition-all hover:scale-105 cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedProduct(product.id)}
            >
              <div className="text-3xl mb-2">{product.icon}</div>
              <p className="font-semibold text-sm text-gray-800">{product.name}</p>
              <p className="text-xs text-gray-500">{product.category}</p>

              <div className="flex items-center gap-1 my-2">
                <span className="text-yellow-500">⭐</span>
                <span className="text-xs text-gray-600">{product.rating}</span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 line-through">₹{product.price}</p>
                  <p className="font-bold text-green-600">₹{discountedPrice.toFixed(0)}</p>
                </div>
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {product.discount}% OFF
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {selectedProduct && (
        <div className="animate-fadeIn fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 animate-slideInUp">
            {(() => {
              const product = products.find((p) => p.id === selectedProduct);
              const discountedPrice = product!.price - (product!.price * product!.discount) / 100;
              return (
                <>
                  <div className="text-6xl text-center mb-4">{product!.icon}</div>
                  <h2 className="text-2xl font-bold text-center mb-2">{product!.name}</h2>
                  <p className="text-center text-gray-600 mb-4">{product!.category}</p>

                  <div className="bg-blue-50 p-4 rounded-lg mb-4 text-center">
                    <p className="text-sm text-gray-600 mb-1">Price</p>
                    <p className="text-sm text-gray-400 line-through">₹{product!.price}</p>
                    <p className="text-3xl font-bold text-blue-600">₹{discountedPrice.toFixed(0)}</p>
                    <p className="text-red-500 font-bold mt-2">Save ₹{(product!.price - discountedPrice).toFixed(0)}</p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-800 font-bold rounded-lg hover:bg-gray-50 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:scale-105 transform transition-all"
                    >
                      Buy Now
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
