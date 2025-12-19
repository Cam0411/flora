
import React from 'react';
import { AppView } from '../types';

interface ProfileViewProps {
  onNavigateAI: () => void;
  onNavigateQR: () => void;
  onNavigateInsights: () => void;
  onNavigateSettings: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onNavigateAI, onNavigateQR, onNavigateInsights, onNavigateSettings }) => {
  return (
    <div className="bg-[#F8F4FF] min-h-screen px-4 py-8 pb-32">
      <h1 className="text-xl font-bold text-slate-400 mb-6 px-2">Trang cá nhân</h1>

      {/* Header Profile Card */}
      <div className="bg-white rounded-[24px] p-5 shadow-sm mb-4 relative">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-100">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
            </div>
            <div>
              <h2 className="text-[#005187] font-bold text-lg">Motoo thích hoa</h2>
              <span className="bg-[#FFF9C4] text-[#FBC02D] text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">Thành viên vàng</span>
            </div>
          </div>
          <div className="flex space-x-3 mt-2">
            <div className="relative">
               <svg className="w-6 h-6 text-[#005187]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">7</span>
            </div>
            <div className="relative">
               <svg className="w-6 h-6 text-[#005187]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">2</span>
            </div>
            <div className="relative" onClick={onNavigateSettings}>
               <svg className="w-6 h-6 text-[#005187]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>
            </div>
          </div>
        </div>
        <div className="flex space-x-6 text-[11px] font-bold text-[#005187] px-2">
          <span>3 Người theo dõi</span>
          <span>24 Đang theo dõi</span>
        </div>
      </div>

      {/* Orders Section */}
      <div className="bg-white rounded-[24px] p-5 shadow-sm mb-4">
        <h3 className="text-[#005187] font-bold mb-4">Đơn mua</h3>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Chờ xác nhận', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
            { label: 'Chờ lấy hàng', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
            { label: 'Chờ giao hàng', icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0' },
            { label: 'Đánh giá', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 h-12 bg-[#E3F2FD] rounded-xl flex items-center justify-center mb-1 text-[#005187]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
              </div>
              <span className="text-[9px] font-bold text-[#005187] text-center leading-tight">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Financial Section */}
      <div className="bg-white rounded-[24px] p-5 shadow-sm mb-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FF5CA8 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
        <div className="flex justify-between items-center mb-4 relative z-10">
          <h3 className="text-[#005187] font-bold">Dịch vụ tài chính</h3>
          <button className="text-slate-300 text-[10px] font-bold">Xem thêm &gt;&gt;</button>
        </div>
        <div className="flex justify-around relative z-10">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-[#005187] rounded-xl flex items-center justify-center mb-1 text-white shadow-md">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </div>
            <span className="text-[9px] font-bold text-[#005187]">Ví tiền</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-[#005187] rounded-xl flex items-center justify-center mb-1 text-white shadow-md">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <span className="text-[9px] font-bold text-[#005187]">Bảo hiểm Flowera</span>
          </div>
        </div>
      </div>

      {/* Utilities Section */}
      <div className="bg-white rounded-[24px] p-5 shadow-sm mb-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[#005187] font-bold">Tiện ích</h3>
          <button className="text-slate-300 text-[10px] font-bold">Xem thêm &gt;&gt;</button>
        </div>
        <div className="grid grid-cols-4 gap-4 px-2">
          <button onClick={onNavigateAI} className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#FF5CA8] to-[#FF98C8] rounded-xl flex items-center justify-center mb-1 text-white shadow-lg group-active:scale-95 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <span className="text-[10px] font-bold text-[#005187]">Ai Mix</span>
          </button>
          <button onClick={onNavigateInsights} className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#A85CFF] to-[#D898FF] rounded-xl flex items-center justify-center mb-1 text-white shadow-lg group-active:scale-95 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <span className="text-[10px] font-bold text-[#005187] text-center leading-[10px]">Data Layer</span>
          </button>
          <button className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#FFB100] to-[#FFD166] rounded-xl flex items-center justify-center mb-1 text-white shadow-lg group-active:scale-95 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
            </div>
            <span className="text-[10px] font-bold text-[#005187]">Voucher</span>
          </button>
          <button onClick={onNavigateQR} className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#005187] to-[#4082B0] rounded-xl flex items-center justify-center mb-1 text-white shadow-lg group-active:scale-95 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
            </div>
            <span className="text-[10px] font-bold text-[#005187] text-center leading-[10px]">Ký ức QR</span>
          </button>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-[24px] overflow-hidden shadow-sm">
        {[
          { label: 'Chương trình khuyến mãi', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
          { label: 'Đã xem gần đây', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
          { label: 'Quản lý hồ sơ', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
          { label: 'Cài đặt hệ thống', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', onClick: onNavigateSettings },
          { label: 'Hỗ trợ cá nhân', icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
        ].map((item, idx) => (
          <div key={idx} onClick={item.onClick} className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0 active:bg-slate-50 transition-colors cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#005187] rounded-lg flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
              </div>
              <span className="text-sm font-medium text-slate-600">{item.label}</span>
            </div>
            <svg className="w-4 h-4 text-[#005187]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileView;
