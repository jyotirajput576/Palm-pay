'use client';

export default function GradientWavesBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" />
      <div
        className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"
        style={{ animationDelay: '4s' }}
      />

      {/* Gradient lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path
          d="M0,100 Q250,50 500,100 T1000,100 T1500,100"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-wave"
        />
        <path
          d="M0,150 Q250,100 500,150 T1000,150 T1500,150"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-wave"
          style={{ animationDelay: '1s' }}
        />
        <path
          d="M0,200 Q250,150 500,200 T1000,200 T1500,200"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-wave"
          style={{ animationDelay: '2s' }}
        />
      </svg>

      <style jsx>{`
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
        @keyframes wave {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-50px);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-wave {
          animation: wave 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
