'use client';

import { useState } from 'react';

export default function ReferralSection() {
  const [copied, setCopied] = useState(false);
  const referralCode = 'PALMPAY2024';
  const referralsCount = 12;
  const totalEarnings = 2400;

  const copyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg p-6 text-white mb-4">
        <p className="text-sm opacity-90 mb-2">🎯 Referral Earnings</p>
        <h2 className="text-4xl font-bold animate-slideInRight">₹{totalEarnings}</h2>
        <p className="text-xs opacity-75 mt-2">From {referralsCount} successful referrals</p>
      </div>

      <div className="space-y-3">
        {/* Referral Code Card */}
        <div className="animate-slideInUp bg-white p-4 border-2 border-green-200 rounded-lg hover:shadow-lg transition-all">
          <p className="text-sm text-gray-600 mb-2">Your Referral Code</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-green-50 p-3 rounded border border-green-300">
              <p className="font-bold text-lg text-green-700">{referralCode}</p>
            </div>
            <button
              onClick={copyCode}
              className="px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded font-semibold transition-all active:scale-95"
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* How It Works */}
        <div className="animate-slideInUp bg-white p-4 border-2 border-green-200 rounded-lg" style={{ animationDelay: '0.1s' }}>
          <p className="font-bold text-gray-800 mb-3">📊 How It Works</p>
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
              <p className="text-sm text-gray-700">Share your code with friends</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
              <p className="text-sm text-gray-700">They sign up using your code</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
              <p className="text-sm text-gray-700">Earn ₹200 per successful referral</p>
            </div>
          </div>
        </div>

        {/* Referral Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="animate-slideInUp bg-blue-50 p-3 rounded-lg border border-blue-200" style={{ animationDelay: '0.2s' }}>
            <p className="text-xs text-gray-600">Total Referrals</p>
            <p className="text-2xl font-bold text-blue-600">{referralsCount}</p>
          </div>
          <div className="animate-slideInUp bg-purple-50 p-3 rounded-lg border border-purple-200" style={{ animationDelay: '0.3s' }}>
            <p className="text-xs text-gray-600">Avg per Referral</p>
            <p className="text-2xl font-bold text-purple-600">₹200</p>
          </div>
        </div>
      </div>
    </div>
  );
}
