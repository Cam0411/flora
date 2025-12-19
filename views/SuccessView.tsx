
import React from 'react';
import { DesignState } from '../types';

interface SuccessViewProps {
  design: DesignState | null;
  onHome: () => void;
  onQR: () => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ design, onHome, onQR }) => {
  return (
    <div className="min-h-screen bg-[#F6F1FF] flex flex-col items-center justify-center p-8 pb-12">
      <div className="w-full max-w-sm">
        {/* Floating Congratulations Message */}
        <div className="bg-white rounded-3xl p-5 shadow-xl border border-pink-50 flex items-start space-x-3 mb-12 animate-bounceIn">
          <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center shrink-0 text-xl">🤖</div>
          <div className="flex-1">
             <h4 className="text-[11px] font-black text-[#005187] mb-1">🎉 Chúc mừng bạn!</h4>
             <p className="text-[10px] text-slate-500 leading-tight">Bó hoa xinh yêu do chính tay bạn thiết kế đã được đặt thành công 💖</p>
          </div>
        </div>

        {/* Main Success Card */}
        <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-white flex flex-col items-center text-center mb-8">
          <div className="w-24 h-24 bg-[#F0F7FF] rounded-3xl flex items-center justify-center mb-6 text-5xl relative overflow-hidden">
            {design?.imageUrl ? (
              <img src={design.imageUrl} className="w-full h-full object-cover" alt="Success" />
            ) : (
              "📦"
            )}
            <div className="absolute inset-0 bg-blue-500/10 flex items-center justify-center">
               <svg className="w-12 h-12 text-[#005187] opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
          </div>
          <h2 className="text-xl font-black text-[#005187] mb-2 uppercase tracking-widest">Đặt hàng thành công</h2>
          <button className="text-[11px] font-bold text-[#005187] underline hover:opacity-70 transition-opacity">Xem đơn hàng</button>
        </div>

        {/* Detailed Order Info */}
        <div className="bg-white rounded-[32px] p-8 shadow-xl border border-white space-y-6 mb-12">
          <h3 className="text-[12px] font-black text-[#005187] uppercase tracking-widest text-center border-b border-slate-50 pb-4">Thông tin đơn hàng đã đặt</h3>
          <div className="space-y-4">
             <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Tên người nhận:</span>
                <span className="text-[12px] font-black text-[#005187]">Nguyễn Văn Tèo</span>
             </div>
             <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Số điện thoại:</span>
                <span className="text-[12px] font-black text-[#005187]">+84 709 844 585</span>
             </div>
             <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Địa chỉ nhận hàng:</span>
                <span className="text-[12px] font-black text-[#005187] leading-tight">285 Cách Mạng Tháng 8 Phường 12 Quận 10, TP Hồ Chí Minh</span>
             </div>
             <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Tên sản phẩm:</span>
                <span className="text-[12px] font-black text-[#005187]">{design?.name || 'Silent Promise'}</span>
             </div>
             <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Số lượng:</span>
                <span className="text-[12px] font-black text-[#005187]">1</span>
             </div>
             <div className="flex flex-col space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Phong cách / Màu sắc:</span>
                <span className="text-[12px] font-black text-[#005187]">{design?.wrapper || 'Hàn Quốc Chic'}</span>
             </div>
          </div>
        </div>

        <button 
          onClick={onHome}
          className="w-full bg-[#005187] text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-900/20 flex items-center justify-center space-x-4 active:scale-[0.98] transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          <span className="uppercase tracking-[0.2em] text-xs">Quay về trang chủ</span>
        </button>
      </div>
    </div>
  );
};

export default SuccessView;
