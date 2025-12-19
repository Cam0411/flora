
import React from 'react';

interface AIHubViewProps {
  onStartEmotionAI: () => void;
  onStartAIMix: () => void;
}

const AIHubView: React.FC<AIHubViewProps> = ({ onStartEmotionAI, onStartAIMix }) => {
  return (
    <div className="min-h-screen bg-[#F6F1FF] px-6 py-12 flex flex-col items-center">
      <div className="w-20 h-20 bg-white rounded-[28px] shadow-lg flex items-center justify-center mb-8">
        {/* Seedling Icon */}
        <svg className="w-12 h-12 text-[#FF5CA8]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19c-1.1 0-2-.9-2-2 0-.3.1-.5.2-.7L9 15c-1.7 0-3-1.3-3-3s1.3-3 3-3c.3 0 .5.1.8.2L11 8c0-1.7 1.3-3 3-3s3 1.3 3 3c0 .3-.1.5-.2.7l1.2 1.3c1.7 0 3 1.3 3 3s-1.3 3-3 3c-.3 0-.5-.1-.8-.2L16 17c0 1.1-.9 2-2 2h-2z" />
        </svg>
      </div>

      <h2 className="text-3xl font-black text-[#005187] text-center mb-2">Flowera AI</h2>
      <p className="text-sm text-slate-400 text-center mb-12 max-w-[240px]">Chọn cách bạn muốn kiến tạo bó hoa cảm xúc của mình.</p>

      <div className="w-full space-y-6">
        <button 
          onClick={onStartEmotionAI}
          className="w-full bg-white rounded-[32px] p-8 shadow-sm border border-slate-50 flex items-center group active:scale-[0.98] transition-all text-left"
        >
          <div className="w-16 h-16 bg-[#FF5CA8]/10 rounded-2xl flex items-center justify-center text-3xl mr-6 group-hover:scale-110 transition-transform">🧠</div>
          <div className="flex-1">
            <h3 className="text-lg font-black text-[#005187]">Emotion AI</h3>
            <p className="text-xs text-slate-400 leading-snug">Phân tích cảm xúc, gợi ý hoa & lời chúc tinh tế.</p>
          </div>
          <div className="text-[#FF5CA8]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>
        </button>

        <button 
          onClick={onStartAIMix}
          className="w-full bg-[#005187] rounded-[32px] p-8 shadow-lg flex items-center group active:scale-[0.98] transition-all text-left"
        >
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mr-6 group-hover:scale-110 transition-transform">🌿</div>
          <div className="flex-1">
            <h3 className="text-lg font-black text-white">AI Mix</h3>
            <p className="text-xs text-white/60 leading-snug">Tự do phối trộn loại hoa, AI sẽ tạo mẫu 3D cho bạn.</p>
          </div>
          <div className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </div>
        </button>
      </div>

      <div className="mt-12 p-6 bg-white/40 rounded-[28px] border border-white/20">
        <p className="text-[10px] text-center text-[#005187]/60 leading-relaxed italic">
          "Hoa không chỉ là sản phẩm vật lý, mà là một khoảnh khắc số có thể lưu giữ lâu dài thông qua AI."
        </p>
      </div>
    </div>
  );
};

export default AIHubView;
