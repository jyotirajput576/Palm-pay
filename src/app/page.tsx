'use client';

import { useState, useCallback } from 'react';
import IntroScreen from '@/components/IntroScreen';
import { usdToInr } from '@/lib/currency';
import ParticleBackground from '@/components/ParticleBackground';
import BioScanBackground from '@/components/BioScanBackground';
import GradientWavesBackground from '@/components/GradientWavesBackground';
import NeuralNetworkBackground from '@/components/NeuralNetworkBackground';
import HolographicGridBackground from '@/components/HolographicGridBackground';
import EnhancedParticleBackground from '@/components/EnhancedParticleBackground';
import PalmScan from '@/components/PalmScan';
import Payment from '@/components/Payment';
import AccountBalance from '@/components/AccountBalance';
import PaymentHistory from '@/components/PaymentHistory';
import QuickPayment from '@/components/QuickPayment';
import RewardsSection from '@/components/RewardsSection';
import ReferralSection from '@/components/ReferralSection';
import GamesSection from '@/components/GamesSection';
import ShoppingSection from '@/components/ShoppingSection';
import { useNotifications } from '@/components/NotificationSystem';

type Tab = 'home' | 'rewards' | 'referral' | 'games' | 'shopping' | 'scan' | 'payment';

type BackgroundComponent = React.ComponentType;

const BACKGROUND_COMPONENTS: Record<Tab, BackgroundComponent> = {
  home: EnhancedParticleBackground,
  rewards: GradientWavesBackground,
  referral: NeuralNetworkBackground,
  games: HolographicGridBackground,
  shopping: EnhancedParticleBackground,
  scan: BioScanBackground,
  payment: BioScanBackground,
};

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentTab, setCurrentTab] = useState<Tab>('home');
  // Amount is stored in USD and converted to INR for display and charge
  const [amountUsd, setAmountUsd] = useState(10);
  const amount = usdToInr(amountUsd);
  const [balance] = useState(5430.75);
  const { addNotification } = useNotifications();

  const handleScan = useCallback((image: string, confidence: number) => {
    console.log('Palm scanned with confidence:', confidence);
    addNotification({
      type: 'success',
      title: 'Palm Verified!',
      message: `Authentication successful (${Math.round(confidence * 100)}% confidence)`,
      duration: 3000,
    });
    setCurrentTab('payment');
  }, [addNotification]);

  const handleScanError = useCallback((error: string) => {
    addNotification({
      type: 'error',
      title: 'Scan Failed',
      message: error,
      duration: 5000,
    });
  }, [addNotification]);

  const handlePaymentComplete = () => {
    setCurrentTab('home');
  };

  if (showIntro) {
    return <IntroScreen onComplete={() => setShowIntro(false)} />;
  }

  const BackgroundComponent = BACKGROUND_COMPONENTS[currentTab] || EnhancedParticleBackground;

  return (
    <div className="relative min-h-screen transition-all duration-500">
      <BackgroundComponent />
      {/* Header */}
      {currentTab !== 'scan' && currentTab !== 'payment' && (
        <div className="animate-slideInDown sticky top-0 z-40 bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 shadow-lg">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">🫴 Palm Pay</h1>
                <p className="text-xs opacity-90">Secure Biometric Payments</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-90">Balance</p>
                <p className="text-xl font-bold">₹{balance.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scan Page Header */}
      {currentTab === 'scan' && (
        <div className="sticky top-0 z-40 bg-gradient-to-r from-slate-700 to-slate-900 text-white p-4 shadow-lg">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-bold">🫴 Palm Scan</h1>
            <p className="text-xs opacity-90">Biometric Authentication</p>
          </div>
        </div>
      )}

      {currentTab === 'payment' && (
        <div className="sticky top-0 z-40 bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 shadow-lg">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-bold">💳 Payment</h1>
            <p className="text-xs opacity-90">Secure Transaction</p>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto p-4">
        {/* Home Tab */}
        {currentTab === 'home' && (
          <div className="space-y-4 pb-24 animate-fadeIn">
            {/* Account Balance */}
            <AccountBalance balance={balance} />

            {/* Quick Payment Button */}
            <div className="animate-slideInUp">
              <button
                onClick={() => setCurrentTab('scan')}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-lg transform transition-all hover:scale-105 hover:shadow-lg active:scale-95 animate-pulse-glow text-lg"
              >
                🫴 Pay with Palm
              </button>
            </div>

            {/* Quick Payment Options */}
            <QuickPayment />

            {/* Payment History */}
            <div className="animate-slideInUp" style={{ animationDelay: '0.1s' }}>
              <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all">
                <PaymentHistory />
              </div>
            </div>
          </div>
        )}

        {/* Rewards Tab */}
        {currentTab === 'rewards' && (
          <div className="space-y-4 pb-24 animate-fadeIn">
            <button
              onClick={() => setCurrentTab('home')}
              className="mb-4 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
            >
              ← Back
            </button>
            <RewardsSection />
          </div>
        )}

        {/* Referral Tab */}
        {currentTab === 'referral' && (
          <div className="space-y-4 pb-24 animate-fadeIn">
            <button
              onClick={() => setCurrentTab('home')}
              className="mb-4 text-green-600 hover:text-green-800 font-semibold flex items-center gap-2"
            >
              ← Back
            </button>
            <ReferralSection />
          </div>
        )}

        {/* Games Tab */}
        {currentTab === 'games' && (
          <div className="space-y-4 pb-24 animate-fadeIn">
            <button
              onClick={() => setCurrentTab('home')}
              className="mb-4 text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-2"
            >
              ← Back
            </button>
            <GamesSection />
          </div>
        )}

        {/* Shopping Tab */}
        {currentTab === 'shopping' && (
          <div className="space-y-4 pb-24 animate-fadeIn">
            <button
              onClick={() => setCurrentTab('home')}
              className="mb-4 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
            >
              ← Back
            </button>
            <ShoppingSection />
          </div>
        )}

        {/* Scan Tab */}
        {currentTab === 'scan' && (
          <div className="max-w-md mx-auto py-4">
            <button
              onClick={() => setCurrentTab('home')}
              className="mb-4 text-cyan-300 hover:text-cyan-200 font-semibold flex items-center gap-2"
            >
              ← Back
            </button>
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-500 p-8 rounded-lg shadow-2xl animate-slideInUp backdrop-blur-sm">
              <h2 className="text-2xl font-bold mb-4 text-center text-cyan-300">Scan Your Palm</h2>
              <PalmScan onScan={handleScan} onError={handleScanError} />
            </div>
          </div>
        )}

        {/* Payment Tab */}
        {currentTab === 'payment' && (
          <div className="max-w-md mx-auto py-4">
            <button
              onClick={() => setCurrentTab('scan')}
              className="mb-4 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
            >
              ← Back
            </button>
            <div className="bg-white p-8 rounded-lg shadow-lg animate-slideInUp">
              <h2 className="text-2xl font-bold mb-4 text-center">Complete Payment</h2>
              <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                <label className="block text-sm text-gray-600 mb-2">Amount in USD</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amountUsd}
                  onChange={(event) => setAmountUsd(Math.max(0, Number(event.target.value)))}
                  className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:outline-none"
                />
                <p className="text-gray-700 text-center mt-4">
                  <span className="text-sm text-gray-600">Converted INR</span>
                  <br />
                  <span className="text-3xl font-bold text-blue-600">
                    ₹{amount.toFixed(2)} <span className="text-sm opacity-75">(~${amountUsd.toFixed(2)})</span>
                  </span>
                </p>
              </div>
              <Payment amount={amount} currency="inr" />
              <button
                onClick={handlePaymentComplete}
                className="w-full mt-4 text-gray-600 hover:text-gray-800 font-semibold py-2"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      {currentTab !== 'scan' && currentTab !== 'payment' && (
        <div className="animate-slideInUp fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl">
          <div className="max-w-2xl mx-auto px-4 py-2">
            <div className="grid grid-cols-5 gap-1">
              <button
                onClick={() => setCurrentTab('home')}
                className={`p-3 rounded-lg text-center transition-all transform hover:scale-110 ${
                  currentTab === 'home'
                    ? 'bg-blue-100 text-blue-600 font-bold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <span className="text-xl">🏠</span>
                <p className="text-xs mt-1">Home</p>
              </button>

              <button
                onClick={() => setCurrentTab('rewards')}
                className={`p-3 rounded-lg text-center transition-all transform hover:scale-110 ${
                  currentTab === 'rewards'
                    ? 'bg-orange-100 text-orange-600 font-bold'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                <span className="text-xl">⭐</span>
                <p className="text-xs mt-1">Rewards</p>
              </button>

              <button
                onClick={() => setCurrentTab('referral')}
                className={`p-3 rounded-lg text-center transition-all transform hover:scale-110 ${
                  currentTab === 'referral'
                    ? 'bg-green-100 text-green-600 font-bold'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                <span className="text-xl">🎯</span>
                <p className="text-xs mt-1">Refer</p>
              </button>

              <button
                onClick={() => setCurrentTab('games')}
                className={`p-3 rounded-lg text-center transition-all transform hover:scale-110 ${
                  currentTab === 'games'
                    ? 'bg-purple-100 text-purple-600 font-bold'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                <span className="text-xl">🎮</span>
                <p className="text-xs mt-1">Games</p>
              </button>

              <button
                onClick={() => setCurrentTab('shopping')}
                className={`p-3 rounded-lg text-center transition-all transform hover:scale-110 ${
                  currentTab === 'shopping'
                    ? 'bg-cyan-100 text-cyan-600 font-bold'
                    : 'text-gray-600 hover:text-cyan-600'
                }`}
              >
                <span className="text-xl">🛒</span>
                <p className="text-xs mt-1">Shop</p>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
