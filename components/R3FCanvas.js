'use client';

import { useState, useErrorHandler } from 'react';
import { Canvas } from '@react-three/fiber';

export default function R3FCanvas({ children, className = '' }) {
  const [error, setError] = useState(null);

  return (
    <div className={`relative ${className}`}>
      {error ? (
        <div className="w-full h-full flex items-center justify-center bg-dark-700 rounded-xl">
          <div className="text-center p-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm">Loading 3D...</p>
          </div>
        </div>
      ) : (
        <Canvas
          onError={(err) => setError(err)}
          camera={{ position: [0, 0, 2.5], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          {children}
        </Canvas>
      )}
    </div>
  );
}
