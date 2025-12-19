
import React from 'react';
import { AppLogo } from '../constants';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-pastel-gradient flex flex-col items-center justify-center px-8 text-slate-800">
      <AppLogo />
      <h1 className="text-4xl font-dancing text-pink-600 mb-8 tracking-wider">FLOWERA</h1>
      
      <div className="w-full glass-card rounded-[40px] p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-8 text-slate-700">ĐĂNG NHẬP</h2>
        
        <div className="space-y-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Tên đăng nhập hoặc Email" 
              className="w-full bg-white/50 border border-pink-100 rounded-2xl py-4 px-5 outline-none focus:ring-2 focus:ring-pink-300 transition-all text-sm"
            />
          </div>
          
          <div className="relative">
            <input 
              type="password" 
              placeholder="Mật khẩu" 
              className="w-full bg-white/50 border border-pink-100 rounded-2xl py-4 px-5 outline-none focus:ring-2 focus:ring-pink-300 transition-all text-sm"
            />
            <button className="absolute right-4 top-4 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
          
          <div className="text-right">
            <button className="text-xs text-slate-400 hover:text-pink-500">Quên mật khẩu?</button>
          </div>
          
          <button 
            onClick={onLogin}
            className="w-full bg-gradient-to-r from-pink-400 to-indigo-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-pink-200 hover:opacity-90 active:scale-[0.98] transition-all mt-4"
          >
            Đăng nhập
          </button>
        </div>
        
        <div className="mt-8 flex items-center justify-center space-x-4">
          <div className="h-[1px] bg-slate-200 flex-1"></div>
          <span className="text-xs text-slate-400 uppercase tracking-widest">Hoặc</span>
          <div className="h-[1px] bg-slate-200 flex-1"></div>
        </div>
        
        <div className="mt-8 flex justify-center space-x-6">
          {['facebook', 'apple', 'google', 'twitter'].map((platform) => (
            <button key={platform} className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
              <img src={`https://www.vectorlogo.zone/logos/${platform}/${platform}-icon.svg`} className="w-6 h-6" alt={platform} />
            </button>
          ))}
        </div>
      </div>
      
      <p className="mt-10 text-slate-500 text-sm">
        Bạn chưa có tài khoản FlorV? <button className="text-pink-600 font-bold">Đăng ký ngay</button>
      </p>
    </div>
  );
};

export default LoginView;
