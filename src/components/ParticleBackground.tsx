'use client';

import { useState } from 'react';

export default function ParticleBackground() {
  // generate 20 particles with stable random values
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      animationDelay: `${Math.random() * 20}s`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 8 + 4}px`,
      height: `${Math.random() * 8 + 4}px`,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            animationDelay: p.animationDelay,
            left: p.left,
            width: p.width,
            height: p.height,
          }}
        />
      ))}
    </div>
  );
}
