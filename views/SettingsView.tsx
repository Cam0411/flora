
import React, { useState } from 'react';

interface SettingsViewProps {
  onBack: () => void;
  onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack, onLogout }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [sound, setSound] = useState(true);

  const Toggle = ({ enabled, setEnabled }: { enabled: boolean; setEnabled: (v: boolean) => void }) => (
    <button
      onClick={() => setEnabled(!enabled)}
      className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 ${enabled ? 'bg-green-400' : 'bg-slate-200'}`}
    >
      <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${enabled ? 'translate-x-7' : 'translate-x-0'}`} />
    </button>
  );

  const Item = ({ icon, label, subtext, rightElement, onClick, colorClass }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-6 active:bg-slate-50 transition-colors border-b border-slate-50 last:border-none text-left"
    >
      <div className="flex items-center space-x-5">
        <div className={`w-12 h-12 ${colorClass || 'bg-blue-500'} rounded-2xl flex items-center justify-center text-white shadow-sm`}>
          {typeof icon === 'string' ? <span className="text-xl">{icon}</span> : icon}
        </div>
        <div>
          <p className="font-black text-[#005187] text-[13px] leading-tight">{label}</p>
          {subtext && <p className="text-[11px] text-slate-400 font-bold mt-1">{subtext}</p>}
        </div>
      </div>
      {rightElement || (
        <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#FDF9FF] flex flex-col p-6 animate-fadeIn pb-32">
      <header className="flex items-center mb-10 relative shrink-0">
        <h2 className="w-full text-center font-black text-[#005187] text-3xl tracking-tight">Cài Đặt</h2>
        <button onClick={onBack} className="absolute left-0 p-3 bg-white rounded-full shadow-md text-[#005187] active:scale-90 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
      </header>

      <div className="flex-1 space-y-9 overflow-y-auto custom-scrollbar pr-1">
        {/* Account Section */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3 px-2">
             <div className="w-8 h-8 flex items-center justify-center text-[#005187]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
             </div>
             <h3 className="font-black text-[#005187] text-lg">Tài khoản</h3>
          </div>
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-50 overflow-hidden">
             <Item 
              icon={<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>}
              label="Thông tin cá nhân"
              subtext="Quản lý thông tin tài khoản của bạn"
              colorClass="bg-blue-500"
             />
             <Item 
              icon={<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" /><path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" /></svg>}
              label="Thanh toán & Ví"
              subtext="Quản lý phương thức thanh toán"
              colorClass="bg-green-500"
             />
          </div>
        </section>

        {/* Notification Section */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3 px-2 text-[#005187]">
             <span className="text-xl">🔔</span>
             <h3 className="font-black text-[#005187] text-lg">Thông báo</h3>
          </div>
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-50 overflow-hidden">
            <Item 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>}
              label="Nhận thông báo"
              rightElement={<Toggle enabled={notifications} setEnabled={setNotifications} />}
              colorClass="bg-green-400"
            />
          </div>
        </section>

        {/* Interface Section */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3 px-2 text-[#005187]">
             <span className="text-xl">🎨</span>
             <h3 className="font-black text-[#005187] text-lg">Giao diện</h3>
          </div>
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-50 overflow-hidden">
             <Item 
              icon="🌙"
              label="Chế độ tối"
              rightElement={<Toggle enabled={darkMode} setEnabled={setDarkMode} />}
              colorClass="bg-purple-500"
             />
             <Item 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>}
              label="Ngôn ngữ"
              subtext="Tiếng Việt"
              colorClass="bg-blue-400"
             />
             <Item 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>}
              label="Âm thanh"
              rightElement={<Toggle enabled={sound} setEnabled={setSound} />}
              colorClass="bg-pink-500"
             />
          </div>
        </section>

        {/* Support Section */}
        <section className="space-y-4">
          <div className="flex items-center space-x-3 px-2 text-red-500">
             <span className="text-xl font-black">?</span>
             <h3 className="font-black text-[#005187] text-lg">Hỗ trợ</h3>
          </div>
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-50 overflow-hidden">
            <Item 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              label="Trung tâm trợ giúp"
              subtext="Câu hỏi thường gặp và hỗ trợ"
              colorClass="bg-teal-400"
            />
            <Item 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              label="Về chúng tôi"
              subtext="Phiên bản 1.0.0"
              colorClass="bg-blue-600"
            />
          </div>
        </section>

        {/* Legal Links Section */}
        <section className="space-y-4">
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-50 overflow-hidden">
            <Item 
              label="Điều khoản sử dụng"
              colorClass="bg-slate-100 !text-slate-400"
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
            />
            <Item 
              label="Chính sách bảo mật"
              colorClass="bg-slate-100 !text-slate-400"
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>}
            />
          </div>
        </section>

        {/* Logout Section */}
        <section className="pt-4">
          <button 
            onClick={onLogout}
            className="w-full bg-white rounded-[32px] p-6 shadow-sm border border-slate-50 flex items-center justify-between active:scale-[0.98] transition-all"
          >
            <div className="flex items-center space-x-5">
               <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-500 shadow-sm">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
               </div>
               <span className="font-black text-red-500 text-[14px]">Đăng xuất</span>
            </div>
            <svg className="w-5 h-5 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
          </button>
        </section>

        <div className="text-center py-8">
           <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">FlowerShop App</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
