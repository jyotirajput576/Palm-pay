'use client';

export default function HolographicGridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10 bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-950">
      {/* Grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#06b6d4" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <rect width="100%" height="100%" fill="url(#gridGradient)" />
      </svg>

      {/* Animated scan lines */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(
            0deg,
            transparent 24%,
            rgba(6, 182, 212, 0.3) 25%,
            rgba(6, 182, 212, 0.3) 26%,
            transparent 27%,
            transparent 74%,
            rgba(6, 182, 212, 0.3) 75%,
            rgba(6, 182, 212, 0.3) 76%,
            transparent 77%,
            transparent
          )`,
          backgroundSize: '100% 4px',
          animation: 'scanlines 8s linear infinite',
        }}
      />

      {/* Glowing orbs */}
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-2xl"
          style={{
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3), transparent)',
            left: `${25 + i * 20}%`,
            top: `${20 + (i % 2) * 40}%`,
            animation: 'float-orb 10s ease-in-out infinite',
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}

      {/* Vertical scanning line */}
      <div
        className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-20"
        style={{
          animation: 'scan-vertical 4s linear infinite',
        }}
      />

      <style jsx>{`
        @keyframes scanlines {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(10px);
          }
        }
        @keyframes float-orb {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, 30px);
          }
        }
        @keyframes scan-vertical {
          0% {
            left: 0%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </div>
  );
}
