
import React, { useState } from 'react';
import { EmotionInput, FlowerSuggestion, DesignState } from '../types';
import { geminiService } from '../services/geminiService';

interface EmotionAIViewProps {
  onComplete: (suggestion: FlowerSuggestion, design: DesignState) => void;
  onBack: () => void;
}

const EmotionAIView: React.FC<EmotionAIViewProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<FlowerSuggestion | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [input, setInput] = useState<EmotionInput>({
    occasion: '',
    relationship: '',
    mood: '',
    message: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => (s > 1 ? s - 1 : 1));

  const handleAnalysis = async () => {
    setLoading(true);
    try {
      const result = await geminiService.analyzeEmotions(input);
      setSuggestion(result);
      const img = await geminiService.generateBouquetImage(result);
      if (img) setImageUrl(img);
      setStep(5);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      title: "Dịp này bạn muốn dành tặng hoa cho sự kiện gì?",
      options: ['Sinh nhật', 'Kỷ niệm', 'Lời xin lỗi', 'Tỏ tình', 'Chúc mừng', 'Khác'],
      field: 'occasion'
    },
    {
      title: "Món quà này dành cho ai đặc biệt?",
      options: ['Người yêu', 'Vợ/Chồng', 'Bạn thân', 'Đồng nghiệp', 'Cha mẹ', 'Cấp trên'],
      field: 'relationship'
    },
    {
      title: "Phong cách bạn muốn truyền tải qua bó hoa?",
      options: ['Sang trọng', 'Thanh lịch', 'Ngọt ngào', 'Tối giản', 'Sâu sắc', 'Nổi bật'],
      field: 'mood'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-10 bg-white">
        <div className="relative mb-12">
          <div className="w-24 h-24 border-[3px] border-slate-100 border-t-[#005187] rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-2xl animate-pulse">✨</span>
          </div>
        </div>
        <h2 className="text-xl font-black text-[#005187] text-center uppercase tracking-[0.2em] mb-4">Flowera Intelligence</h2>
        <p className="text-slate-400 text-[11px] font-bold text-center uppercase tracking-[0.2em] max-w-[260px] leading-loose animate-pulse">
          Đang thấu hiểu tâm tư của bạn để kiến tạo mẫu hoa độc bản...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF9FF] flex flex-col overflow-hidden">
      {/* Header */}
      <header className="px-6 pt-10 pb-4 flex items-center shrink-0">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-[#005187] active:scale-90 transition-transform">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="flex-1 text-center font-bold text-[#005187] text-xl tracking-[0.2em] uppercase font-dancing italic">Emotion AI</h2>
        <div className="w-11"></div>
      </header>

      {/* Progress Bar */}
      {step <= 4 && (
        <div className="px-10 py-4 shrink-0 flex justify-center space-x-2">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ${step >= s ? 'w-8 bg-[#005187]' : 'w-4 bg-slate-200'}`} />
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-12">
        {step <= 3 ? (
          <div className="flex flex-col h-full animate-fadeIn pt-4">
            <div className="bg-white rounded-[32px] p-8 shadow-xl shadow-indigo-50/50 border border-white mb-8">
              <span className="text-[10px] font-black text-pink-400 uppercase tracking-widest mb-3 block">Bước {step}/4</span>
              <h3 className="text-xl font-black text-[#005187] leading-tight uppercase tracking-tight">{steps[step-1].title}</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {steps[step-1].options.map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    setInput({ ...input, [steps[step-1].field]: opt });
                    nextStep();
                  }}
                  className={`py-6 px-4 rounded-[28px] text-[12px] font-black uppercase tracking-wider transition-all duration-300 ${
                    input[steps[step-1].field as keyof EmotionInput] === opt 
                      ? 'bg-[#005187] text-white shadow-xl scale-[1.02]' 
                      : 'bg-white border border-slate-50 shadow-sm text-[#005187]/70 hover:shadow-md'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : step === 4 ? (
          <div className="flex flex-col h-full animate-fadeIn pt-4">
            <div className="bg-white rounded-[32px] p-8 shadow-xl shadow-indigo-50/50 border border-white mb-8">
              <span className="text-[10px] font-black text-pink-400 uppercase tracking-widest mb-3 block">Bước cuối</span>
              <h3 className="text-xl font-black text-[#005187] leading-tight uppercase tracking-tight">Kể cho Flowera về mong muốn của bạn</h3>
            </div>
            
            <div className="bg-white rounded-[32px] p-6 shadow-xl shadow-indigo-50/50 border border-white mb-8">
              <textarea
                value={input.message}
                onChange={(e) => setInput({ ...input, message: e.target.value })}
                placeholder="Ví dụ: Mình muốn tặng một bó hoa nhẹ nhàng cho mẹ nhân ngày sinh nhật, mẹ thích màu tím và sự đơn giản..."
                className="w-full h-48 bg-slate-50/50 border-none rounded-2xl p-6 outline-none focus:ring-0 text-[13px] font-medium resize-none leading-relaxed text-[#005187]"
              />
            </div>

            <button
              onClick={handleAnalysis}
              className="w-full bg-[#FF5CA8] text-white font-black py-6 rounded-[32px] shadow-2xl shadow-pink-100 active:scale-[0.98] transition-all uppercase tracking-[0.2em] text-[13px]"
            >
              Phân tích & Thiết kế
            </button>
          </div>
        ) : (
          <div className="flex flex-col animate-fadeIn pt-2">
            <div className="bg-white rounded-[48px] shadow-2xl p-8 mb-10 border border-white">
              <div className="aspect-[3/4] rounded-[36px] overflow-hidden mb-8 bg-slate-50 shadow-inner">
                <img 
                  src={imageUrl || 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800'} 
                  className="w-full h-full object-cover" 
                  alt="AI Designed Bouquet" 
                />
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-black text-[#005187] mb-3 tracking-tighter uppercase">{suggestion?.name}</h3>
                
                <div className="bg-pink-50 rounded-full inline-block px-5 py-1.5 mb-6 border border-pink-100">
                  <p className="text-[9px] text-[#FF5CA8] font-black uppercase tracking-widest">Gợi ý phong cách: {suggestion?.meaning}</p>
                </div>
                
                <p className="text-[12px] text-slate-500 font-medium leading-relaxed mb-8 px-4 italic">
                  "{suggestion?.reason}"
                </p>
                
                <div className="bg-slate-50 rounded-[32px] p-6 text-left border border-slate-100">
                   <h5 className="text-[10px] font-black text-[#005187] uppercase tracking-widest mb-4">Các loại hoa AI phối hợp:</h5>
                   <div className="flex flex-wrap gap-2">
                      {suggestion?.flowers.map(f => (
                        <span key={f} className="bg-white px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-500 border border-slate-200 shadow-sm">#{f}</span>
                      ))}
                   </div>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => onComplete(suggestion!, { 
                name: suggestion?.name || 'Personalized Design',
                base: 'Giấy gói hoa', 
                wrapper: 'Giấy lụa cao cấp', 
                flowers: suggestion?.flowers || [],
                imageUrl: imageUrl || undefined
              })} 
              className="w-full bg-[#005187] text-white font-black py-6 rounded-[32px] shadow-2xl shadow-blue-100 active:scale-[0.98] transition-all text-[13px] uppercase tracking-[0.2em]"
            >
              Tìm cửa hàng thực hiện ngay
            </button>
            
            <button onClick={() => setStep(1)} className="mt-8 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] hover:text-[#005187] self-center transition-colors">Thiết kế mẫu khác</button>
          </div>
        )}
      </div>

      {step > 1 && step < 5 && (
        <button onClick={prevStep} className="mb-10 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] self-center">
          Quay lại
        </button>
      )}
    </div>
  );
};

export default EmotionAIView;
