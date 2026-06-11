'use client';

import { useState } from 'react';

interface ParticleStyle extends React.CSSProperties {
  '--particle-color': string;
}

export default function EnhancedParticleBackground() {
  const [particles] = useState(() => Array.from({ length: 50 }, (_, i) => ({
    id: i,
    animationDelay: Math.random() * 20,
    left: Math.random() * 100,
    top: Math.random() * 100,
    width: Math.random() * 6 + 2,
    height: Math.random() * 6 + 2,
    particleColor: `hsl(${Math.random() * 60 + 180}, 100%, 50%)`,
  })));

  const [connectingLines] = useState(() => Array.from({ length: 3 }, (_, i) => ({
    id: i,
    x1: Math.random() * 100,
    y1: Math.random() * 100,
    x2: Math.random() * 100,
    y2: Math.random() * 100,
  })));

  return (
    <div className="absolute inset-0 overflow-hidden -z-10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background blur elements */}
      <div className="absolute top-20 right-10 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute -bottom-8 left-20 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '2s' }} />

      {/* Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle-enhanced"
          style={{
            animationDelay: `${particle.animationDelay}s`,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.width}px`,
            height: `${particle.height}px`,
            '--particle-color': particle.particleColor,
          } as ParticleStyle}
        />
      ))}

      {/* Connecting lines between particles */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="particleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        {connectingLines.map((line) => (
          <line
            key={line.id}
            x1={`${line.x1}%`}
            y1={`${line.y1}%`}
            x2={`${line.x2}%`}
            y2={`${line.y2}%`}
            stroke="url(#particleGradient)"
            strokeWidth="1"
            opacity="0.5"
          />
        ))}
      </svg>

      <style jsx>{`
        .particle-enhanced {
          position: absolute;
          background: var(--particle-color, #06b6d4);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--particle-color, #06b6d4);
          animation: float-particle 20s infinite;
          filter: blur(0.5px);
        }

        @keyframes float-particle {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translate(var(--tx, 100px), var(--ty, -100px)) scale(0.5);
            opacity: 0;
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </div>
  );
}
