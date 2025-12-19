
import React, { useState } from 'react';

interface QRMemoryViewProps {
  onBack: () => void;
}

const QRMemoryView: React.FC<QRMemoryViewProps> = ({ onBack }) => {
  const [isAttached, setIsAttached] = useState(false);

  return (
    <div className="min-h-screen bg-pastel-gradient p-6 flex flex-col">
      <header className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-slate-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="flex-1 text-center font-dancing text-2xl text-pink-600">QR MEMORY</h2>
      </header>

      <div className="flex-1 flex flex-col items-center">
        <div className="glass-card rounded-[40px] p-8 w-full shadow-2xl flex flex-col items-center mb-8">
          <div className="bg-white p-6 rounded-3xl shadow-inner border border-slate-100 mb-6 relative">
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=FLOWERA_MEMORY_${Date.now()}`} alt="QR Code" className="w-40 h-40" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">ID: FLOW-9921</div>
          </div>
          <h3 className="text-xl font-bold text-slate-700 text-center mb-2">Biến bó hoa thành ký ức</h3>
          <p className="text-xs text-slate-400 text-center max-w-[240px]">Đính kèm Video, Lời nhắn thoại hoặc Hình ảnh vào mã QR này.</p>
        </div>

        <div className="w-full space-y-4">
          <div className="grid grid-cols-3 gap-3">
             <button className="flex flex-col items-center space-y-2 p-4 bg-white rounded-3xl border border-slate-50 shadow-sm hover:border-pink-300 transition-colors">
               <span className="text-2xl">📹</span>
               <span className="text-[10px] font-bold text-slate-500">Video</span>
             </button>
             <button className="flex flex-col items-center space-y-2 p-4 bg-white rounded-3xl border border-slate-50 shadow-sm hover:border-pink-300 transition-colors">
               <span className="text-2xl">🎙️</span>
               <span className="text-[10px] font-bold text-slate-500">Audio</span>
             </button>
             <button className="flex flex-col items-center space-y-2 p-4 bg-white rounded-3xl border border-slate-50 shadow-sm hover:border-pink-300 transition-colors">
               <span className="text-2xl">🖼️</span>
               <span className="text-[10px] font-bold text-slate-500">Ảnh</span>
             </button>
          </div>

          <div className="bg-white rounded-[30px] p-6 shadow-sm border border-slate-50">
            <h4 className="text-sm font-bold text-slate-700 mb-4">Ghi chú cho nghệ nhân:</h4>
            <div className="space-y-3">
               <label className="flex items-center space-x-3 cursor-pointer">
                 <input type="checkbox" className="w-5 h-5 rounded-full border-pink-200 text-pink-500 focus:ring-pink-400" />
                 <span className="text-xs text-slate-500">In mã QR lên thiệp tay</span>
               </label>
               <label className="flex items-center space-x-3 cursor-pointer">
                 <input type="checkbox" className="w-5 h-5 rounded-full border-pink-200 text-pink-500 focus:ring-pink-400" />
                 <span className="text-xs text-slate-500">Gắn mã QR trực tiếp vào nơ bó hoa</span>
               </label>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          setIsAttached(true);
          setTimeout(() => onBack(), 2000);
        }}
        className="mt-8 w-full bg-gradient-to-r from-pink-400 to-indigo-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-pink-200 hover:opacity-90 active:scale-[0.98] transition-all"
      >
        {isAttached ? 'Đã đính kèm thành công!' : 'Hoàn tất đơn hàng'}
      </button>
    </div>
  );
};

export default QRMemoryView;
