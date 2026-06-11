'use client';

import { useState } from 'react';

export default function BioScanBackground() {
  const [particles] = useState(() => Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    opacity: Math.random() * 0.7,
    animationDelay: Math.random() * 4,
  })));

  return (
    <div className="absolute inset-0 overflow-hidden -z-10 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Fingerprint glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-64 h-64">
          {/* Outer rings */}
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-cyan-500/30"
              style={{
                width: `${150 + i * 30}px`,
                height: `${150 + i * 30}px`,
                left: `${-75 - i * 15}px`,
                top: `${-75 - i * 15}px`,
                animation: `pulse-ring 3s ease-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
          
          {/* Center glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-radial from-cyan-400/40 to-transparent blur-3xl animate-pulse" />
          
          {/* Fingerprint lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-40"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="fingerprint" x1="0%" y1="0%" x2="100%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#0493c4" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M 100 20 Q 150 50 150 100 Q 150 150 100 180 Q 50 150 50 100 Q 50 50 100 20"
              stroke="url(#fingerprint)"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M 100 30 Q 140 55 140 100 Q 140 145 100 170 Q 60 145 60 100 Q 60 55 100 30"
              stroke="url(#fingerprint)"
              strokeWidth="0.8"
              fill="none"
            />
            <path
              d="M 100 40 Q 130 60 130 100 Q 130 140 100 160 Q 70 140 70 100 Q 70 60 100 40"
              stroke="url(#fingerprint)"
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            opacity: particle.opacity,
            animation: `float 8s ease-in-out infinite`,
            animationDelay: `${particle.animationDelay}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes pulse-ring {
          from {
            transform: scale(0.8);
            opacity: 1;
          }
          to {
            transform: scale(1.2);
            opacity: 0;
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(10px, -10px);
          }
          50% {
            transform: translate(0, -20px);
          }
          75% {
            transform: translate(-10px, -10px);
          }
        }
      `}</style>
    </div>
  );
}
