
import React, { useState } from 'react';
import { DesignState, Store } from '../types';

interface CheckoutViewProps {
  design: DesignState | null;
  store: Store | null;
  onConfirm: () => void;
  onBack: () => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ design, store, onConfirm, onBack }) => {
  const [deliveryMethod, setDeliveryMethod] = useState('fast');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [videoAttached, setVideoAttached] = useState(false);

  const basePrice = store?.price || 450000;
  const deliveryFee = deliveryMethod === 'fast' ? 45000 : 30000;
  const discount = 45000;
  const total = basePrice + deliveryFee - discount - 1000;

  const handleVideoUpload = () => {
    // Simulating file picker/camera trigger
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'video/*';
    input.capture = 'environment';
    input.onchange = () => setVideoAttached(true);
    input.click();
  };

  return (
    <div className="min-h-screen bg-[#F6F1FF] flex flex-col pb-12">
      <header className="flex items-center px-6 py-8 shrink-0">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-[#005187] active:scale-90 transition-transform">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="flex-1 text-center font-black text-[#005187] text-[15px] uppercase tracking-[0.2em]">Thanh toán</h2>
        <button className="p-2 bg-white rounded-full shadow-sm text-[#005187]"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></button>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 space-y-5 pb-6">
        {/* User Info */}
        <div className="bg-white rounded-[28px] p-5 shadow-sm border border-slate-50 flex items-start space-x-4">
          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-[#005187] shrink-0">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
          </div>
          <div className="flex-1">
            <h4 className="font-black text-[#005187] text-[13px] mb-1">Nguyễn Văn Tèo</h4>
            <p className="text-[10px] text-slate-500 font-bold mb-1">+84 709 844 585</p>
            <p className="text-[10px] text-slate-400 font-medium leading-tight">285 Cách Mạng Tháng 8 Phường 12 Quận 10, TP Hồ Chí Minh</p>
          </div>
          <button className="text-[10px] font-black text-[#005187] underline">Sửa</button>
        </div>

        {/* Product Summary */}
        <div className="bg-white rounded-[28px] p-4 shadow-sm border border-slate-50 flex items-center space-x-4">
          <div className="w-20 h-24 rounded-2xl overflow-hidden shadow-inner shrink-0 border border-slate-50">
            <img src={design?.imageUrl || 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=400'} className="w-full h-full object-cover" alt="Flower Design" />
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="font-black text-[#005187] text-[14px] mb-1 truncate max-w-[160px]">{design?.name || 'Silent Promise'}</h3>
            <p className="text-[#FF5CA8] font-black text-sm mb-2">{basePrice.toLocaleString()}đ</p>
            <div className="flex items-center space-x-2">
              <span className="bg-pink-50 text-[#FF5CA8] text-[8px] font-black px-3 py-1 rounded-lg uppercase tracking-wider">{design?.wrapper || 'K-Style'}</span>
              <span className="text-slate-300 text-[9px] font-black py-1">x1</span>
            </div>
          </div>
        </div>

        {/* Message & Video Section */}
        <div className="bg-white rounded-[28px] p-6 shadow-sm border border-slate-50 space-y-6">
          <div className="space-y-3">
             <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-[#005187] uppercase tracking-widest">Lời nhắn gửi yêu thương</span>
                <span className="text-[10px] text-slate-300 font-bold">0/200</span>
             </div>
             <div className="relative">
               <textarea 
                placeholder="Viết lời nhắn gửi ở đây..." 
                className="w-full bg-slate-50 rounded-2xl py-4 px-5 text-[11px] outline-none border-none shadow-inner min-h-[80px] font-medium text-slate-600"
               />
               <div className="absolute right-4 bottom-4 w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#005187] shadow-sm cursor-pointer active:scale-90 transition-transform">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/></svg>
               </div>
             </div>
          </div>

          {/* QR Memory Video Attachment */}
          <div className="space-y-3">
            <h5 className="text-[10px] font-black text-[#005187] uppercase tracking-widest">QR Memory - Ký ức kỹ thuật số</h5>
            <button 
              onClick={handleVideoUpload}
              className={`w-full group flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed transition-all ${videoAttached ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-200 hover:border-[#FF5CA8] hover:bg-pink-50/30'}`}
            >
              {videoAttached ? (
                <div className="flex items-center space-x-3 text-green-600 animate-fadeIn">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-black uppercase tracking-tight">Đã đính kèm Clip thành công!</p>
                    <p className="text-[9px] font-bold opacity-70">Nhấn để thay đổi video khác</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#FF5CA8] shadow-sm mb-3 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  </div>
                  <p className="text-[11px] font-black text-[#005187] uppercase tracking-tighter">Quay Clip hoặc Tải lên video</p>
                  <p className="text-[9px] text-slate-400 font-bold mt-1">Video sẽ được gắn vào mã QR trên bó hoa</p>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Vouchers */}
        <div className="bg-white rounded-[28px] p-5 shadow-sm border border-slate-50 flex items-center justify-between">
           <div className="flex items-center space-x-3">
              <span className="text-xl">🎟️</span>
              <span className="text-[11px] font-black text-[#005187] uppercase">Voucher ưu đãi</span>
           </div>
           <button className="text-[#FF5CA8] font-black text-[10px] uppercase tracking-widest">Chọn mã ></button>
        </div>

        {/* Delivery Options */}
        <div className="bg-white rounded-[28px] p-6 shadow-sm border border-slate-50 space-y-4">
          <div className="flex justify-between items-center mb-1">
            <h4 className="text-[10px] font-black text-[#005187] uppercase tracking-widest">Phương thức vận chuyển</h4>
          </div>
          
          <div className="space-y-3">
            <button onClick={() => setDeliveryMethod('fast')} className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${deliveryMethod === 'fast' ? 'border-[#FF5CA8] bg-pink-50/30' : 'border-slate-50 bg-slate-50/50'}`}>
              <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm">🚚</div>
                 <div className="text-left">
                    <p className="text-[11px] font-black text-[#005187]">Giao hàng siêu tốc</p>
                    <p className="text-[10px] text-[#FF5CA8] font-black">45.000đ <span className="text-slate-300 line-through font-bold ml-1 text-[9px]">50.000đ</span></p>
                 </div>
              </div>
              <div className="bg-[#005187] text-white text-[8px] px-2 py-1 rounded-md font-black">2 GIỜ</div>
            </button>

            <button onClick={() => setDeliveryMethod('standard')} className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${deliveryMethod === 'standard' ? 'border-[#FF5CA8] bg-pink-50/30' : 'border-slate-50 bg-slate-50/50'}`}>
              <div className="flex items-center space-x-4">
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm">📦</div>
                 <div className="text-left">
                    <p className="text-[11px] font-black text-[#005187]">Giao hàng tiết kiệm</p>
                    <p className="text-[10px] text-[#FF5CA8] font-black">30.000đ <span className="text-slate-300 line-through font-bold ml-1 text-[9px]">42.000đ</span></p>
                 </div>
              </div>
              <div className="bg-[#005187] text-white text-[8px] px-2 py-1 rounded-md font-black">4 GIỜ</div>
            </button>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-white rounded-[28px] p-6 shadow-sm border border-slate-50 space-y-3">
          <div className="flex justify-between text-[11px] text-slate-400 font-bold uppercase tracking-tight">
             <span>Tổng tiền hàng</span>
             <span className="text-slate-600">{basePrice.toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-bold uppercase tracking-tight">
             <span>Phí vận chuyển</span>
             <span className="text-slate-600">{deliveryFee.toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between text-[11px] text-red-400 font-bold uppercase tracking-tight">
             <span>Ưu đãi thành viên</span>
             <span>-{(discount + 1000).toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-slate-50 mt-2">
             <span className="font-black text-[#005187] text-[15px] uppercase tracking-widest">Tổng thanh toán</span>
             <span className="font-black text-[#FF5CA8] text-xl">{total.toLocaleString()}đ</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-[#F6F1FF] border-t border-white/50 shrink-0">
        <button 
          onClick={onConfirm}
          className="w-full bg-[#005187] text-white font-black py-5 rounded-[22px] shadow-2xl shadow-blue-900/20 active:scale-[0.98] transition-all uppercase tracking-[0.3em] text-[13px]"
        >
          Đặt hàng ngay
        </button>
      </div>
    </div>
  );
};

export default CheckoutView;
