
import React from 'react';

export const COLORS = {
  primary: '#ec4899', // Pink-500
  secondary: '#6366f1', // Indigo-500
  accent: '#f472b6', // Pink-400
};

export const AppLogo = () => (
  <div className="relative w-24 h-24 mx-auto mb-4">
    <div className="absolute inset-0 bg-gradient-to-tr from-pink-300 to-blue-300 rounded-3xl opacity-50 blur-xl animate-pulse"></div>
    <div className="relative flex items-center justify-center w-full h-full bg-white rounded-3xl shadow-lg border border-pink-100">
      <svg viewBox="0 0 100 100" className="w-16 h-16 text-pink-400">
        <path fill="currentColor" d="M50 20c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm25 25c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zM50 70c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zM25 45c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10z" />
        <circle fill="currentColor" cx="50" cy="50" r="8" />
      </svg>
    </div>
  </div>
);
