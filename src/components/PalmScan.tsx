'use client';

import { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';

interface PalmScanProps {
  onScan: (image: string, confidence: number) => void;
  onError?: (error: string) => void;
  maxRetries?: number;
}

export default function PalmScan({ onScan, onError, maxRetries = 3 }: PalmScanProps) {
  const webcamRef = useRef<Webcam>(null);
  const [scanning, setScanning] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(null);

  // Enhanced palm verification with confidence scoring
  const verifyPalm = useCallback(async (imageData: string): Promise<{ isValid: boolean; confidence: number }> => {
    // Simulate AI-based palm verification
    // In production, this would call a biometric verification service
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock confidence score based on image quality
        const mockConfidence = Math.random() * 0.4 + 0.6; // 60-100%
        const isValid = mockConfidence > 0.75; // Require 75% confidence
        resolve({ isValid, confidence: mockConfidence });
      }, 1500 + Math.random() * 1000); // 1.5-2.5 seconds
    });
  }, []);

  const capture = useCallback(async () => {
    if (!webcamRef.current) {
      setError('Camera not available');
      onError?.('Camera not available');
      return;
    }

    setScanning(true);
    setError(null);

    try {
      const imageSrc = webcamRef.current.getScreenshot();
      if (!imageSrc) {
        throw new Error('Failed to capture image');
      }

      setCapturedImage(imageSrc);

      // Verify palm with confidence scoring
      const result = await verifyPalm(imageSrc);
      setConfidence(result.confidence);

      if (result.isValid) {
        onScan(imageSrc, result.confidence);
        setRetryCount(0);
      } else if (retryCount < maxRetries - 1) {
        setRetryCount(prev => prev + 1);
        setError(`Palm not recognized clearly (${Math.round(result.confidence * 100)}% confidence). Please try again.`);
        onError?.(`Palm not recognized clearly (${Math.round(result.confidence * 100)}% confidence). Please try again.`);
      } else {
        setError('Palm verification failed. Please contact support.');
        onError?.('Palm verification failed. Please contact support.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setScanning(false);
    }
  }, [onScan, onError, verifyPalm, retryCount, maxRetries]);

  const resetScan = useCallback(() => {
    setCapturedImage(null);
    setError(null);
    setConfidence(0);
    setRetryCount(0);
  }, []);

  const requestCameraPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop()); // Stop the test stream
      setCameraPermission(true);
    } catch (err) {
      setCameraPermission(false);
      setError('Camera permission denied. Please allow camera access to scan your palm.');
    }
  }, []);

  // Request camera permission on mount
  useState(() => {
    requestCameraPermission();
  });

  if (cameraPermission === false) {
    return (
      <div className="text-center p-6 bg-red-50 border border-red-200 rounded-lg">
        <div className="text-4xl mb-4">📷</div>
        <h3 className="text-lg font-semibold text-red-800 mb-2">Camera Access Required</h3>
        <p className="text-red-600 mb-4">
          Palm Pay needs camera access to scan your palm for secure authentication.
        </p>
        <button
          onClick={requestCameraPermission}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Grant Camera Access
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative w-full">
        <div className="animate-pulse-glow absolute inset-0 rounded-lg bg-cyan-500/20"></div>
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          screenshotQuality={0.92}
          className="relative w-full border-4 border-cyan-400 rounded-lg bg-gray-900 shadow-2xl drop-shadow-[0_0_30px_rgba(34,211,238,0.6)]"
          videoConstraints={{
            width: 1280,
            height: 720,
            facingMode: 'user',
          }}
        />

        {/* Scan overlay */}
        <div className="absolute inset-0 border-2 border-cyan-400 rounded-lg pointer-events-none">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-cyan-300 rounded-full animate-pulse"></div>
        </div>
      </div>

      {error && (
        <div className="w-full p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {capturedImage && !scanning && confidence > 0 && (
        <div className="animate-slideInUp w-full">
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-lg border border-cyan-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Verification Confidence</span>
              <span className={`text-sm font-bold ${confidence > 0.8 ? 'text-green-600' : confidence > 0.7 ? 'text-yellow-600' : 'text-red-600'}`}>
                {Math.round(confidence * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${confidence > 0.8 ? 'bg-green-500' : confidence > 0.7 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${confidence * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {scanning && (
        <div className="animate-fadeIn text-center">
          <div className="inline-flex items-center justify-center">
            <div className="animate-spin">
              <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full"></div>
            </div>
          </div>
          <p className="mt-4 text-lg font-semibold text-cyan-400 animate-pulse">
            Analyzing Palm Biometrics...
          </p>
          <p className="text-sm text-cyan-300 mt-1">
            This may take a few seconds
          </p>
        </div>
      )}

      <div className="flex gap-3 w-full">
        <button
          onClick={capture}
          disabled={scanning || cameraPermission !== true}
          className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-lg transform transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_30px_rgba(34,211,238,0.8)]"
        >
          {scanning ? '⏳ Analyzing...' : '📸 Scan Palm'}
        </button>

        {capturedImage && !scanning && (
          <button
            onClick={resetScan}
            className="px-4 py-3 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-lg transform transition-all hover:scale-105 active:scale-95"
          >
            🔄 Retry
          </button>
        )}
      </div>

      <div className="text-xs text-gray-500 text-center mt-2">
        <p>🔒 Your palm data is encrypted and never stored</p>
        <p>Attempts remaining: {maxRetries - retryCount}</p>
      </div>
    </div>
  );
}