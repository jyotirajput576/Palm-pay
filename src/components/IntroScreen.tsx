'use client';

import { useEffect, useState } from 'react';

export default function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [isScanning, setIsScanning] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowText(true), 500);
    const timer2 = setTimeout(() => setIsScanning(true), 1500);
    const timer3 = setTimeout(() => onComplete(), 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex flex-col items-center justify-center overflow-hidden relative">
      {/* Animated background orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 text-center max-w-md px-6">
        {/* Logo/Brand */}
        <div className={`mb-12 transition-all duration-1000 ${showText ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            🫴
          </h1>
          <h2 className="text-4xl font-bold text-white mb-2">Palm Pay</h2>
          <p className="text-cyan-300 text-lg">Biometric Payment System</p>
        </div>

        {/* Palm Scanner Animation */}
        <div className="relative h-64 flex items-center justify-center mb-12">
          {/* Scanner Container */}
          <div className="relative w-48 h-48">
            {/* Outer rings */}
            <div
              className={`absolute inset-0 rounded-full border-2 border-cyan-400 transition-all duration-1000 ${
                isScanning ? 'scale-100 opacity-30' : 'scale-90 opacity-0'
              }`}
              style={{
                animation: isScanning ? 'pulse-ring 2s ease-out infinite' : 'none',
              }}
            ></div>

            {/* Middle ring */}
            <div
              className={`absolute inset-8 rounded-full border-2 border-blue-400 transition-all duration-1000 ${
                isScanning ? 'scale-100 opacity-40' : 'scale-85 opacity-0'
              }`}
              style={{
                animation: isScanning ? 'pulse-ring 2s ease-out 0.3s infinite' : 'none',
              }}
            ></div>

            {/* Inner ring */}
            <div
              className={`absolute inset-16 rounded-full border-2 border-purple-400 transition-all duration-1000 ${
                isScanning ? 'scale-100 opacity-50' : 'scale-80 opacity-0'
              }`}
              style={{
                animation: isScanning ? 'pulse-ring 2s ease-out 0.6s infinite' : 'none',
              }}
            ></div>

            {/* Center palm icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={`text-6xl transition-all duration-500 ${
                  isScanning ? 'scale-110 drop-shadow-[0_0_30px_rgba(34,211,238,0.8)]' : 'scale-100'
                }`}
              >
                👋
              </div>
            </div>

            {/* Scanning lines */}
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan"></div>
              </div>
            )}

            {/* Glow effect */}
            {isScanning && (
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 opacity-10 blur-2xl animate-pulse"></div>
            )}
          </div>
        </div>

        {/* Status Text */}
        <div className="h-8 mb-8">
          {!isScanning && showText && (
            <p className={`text-cyan-300 text-sm animate-fadeIn`}>
              Initializing Palm Scan...
            </p>
          )}
          {isScanning && (
            <p className={`text-cyan-300 text-sm font-semibold animate-pulse`}>
              ✓ Palm Verified - Accessing Wallet
            </p>
          )}
        </div>

        {/* Loading bar */}
        <div className={`w-full h-1 bg-slate-700 rounded-full overflow-hidden transition-all duration-1000 ${
          showText ? 'opacity-100' : 'opacity-0'
        }`}>
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full animate-loadingBar"
            style={{
              animation: isScanning ? 'loadingBar 2.5s ease-in-out forwards' : 'none',
            }}
          ></div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
    </div>
  );
}
