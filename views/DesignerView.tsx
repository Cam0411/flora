
import React, { useState, useMemo } from 'react';
import { FlowerSuggestion, DesignState } from '../types';
import { geminiService } from '../services/geminiService';

interface DesignerViewProps {
  suggestion: FlowerSuggestion | null;
  onComplete: (design: DesignState) => void;
  onBack: () => void;
}

const DesignerView: React.FC<DesignerViewProps> = ({ suggestion, onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [poeticName, setPoeticName] = useState(suggestion?.name || 'Thiết kế của tôi');
  const [aiAnalysis, setAiAnalysis] = useState<FlowerSuggestion | null>(suggestion);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [design, setDesign] = useState<DesignState>({
    name: poeticName,
    base: 'Giấy gói hoa',
    wrapper: 'Hồng Phấn (Dusty Rose)',
    flowers: suggestion?.flowers || []
  });

  const [form, setForm] = useState({
    style: 'Sang Trọng',
    shape: 'Bó dọc tự nhiên'
  });

  const vaseOptions = [
    { id: 'v1', name: 'Bình thủy tinh Nordic', desc: 'Minimalism, trong suốt tinh tế', img: 'https://images.unsplash.com/photo-1612041294806-039775f92276?q=80&w=400' },
    { id: 'v2', name: 'Sứ nhám Organic', desc: 'Dáng uốn lượn, nghệ thuật hiện đại', img: 'https://images.unsplash.com/photo-1590650113295-802521f7596b?q=80&w=400' },
    { id: 'v3', name: 'Bình đá Travertine', desc: 'Chất liệu tự nhiên, sang trọng bậc nhất', img: 'https://images.unsplash.com/photo-1516515429572-1f9f3b397577?q=80&w=400' },
    { id: 'v4', name: 'Bình kim loại mạ Chrome', desc: 'Phong cách Futurism hiện đại', img: 'https://images.unsplash.com/photo-1572297821045-341d2cecc721?q=80&w=400' },
  ];

  const wrapOptions = [
    { id: 'w1', name: 'Hồng Phấn (Dusty Rose)', desc: 'Giấy lụa mờ cao cấp', color: '#FBCFE8' },
    { id: 'w2', name: 'Xanh Thiên Thanh (Sky Blue)', desc: 'Tone pastel nhẹ nhàng', color: '#BAE6FD' },
    { id: 'w3', name: 'Trắng Kem (Pure Cream)', desc: 'Thanh tao và tinh tế', color: '#FFFBEB' },
    { id: 'w4', name: 'Cam San Hô (Coral)', desc: 'Ấm áp và nổi bật', color: '#FDA4AF' },
    { id: 'w5', name: 'Xanh Sage (Modern Green)', desc: 'Tự nhiên, tối giản', color: '#D1FAE5' },
    { id: 'w6', name: 'Xanh Than (Deep Navy)', desc: 'Sang trọng, huyền bí', color: '#1E293B' },
    { id: 'w7', name: 'Vàng Nắng (Soft Butter)', desc: 'Trẻ trung, hiện đại', color: '#FEF3C7' },
    { id: 'w8', name: 'Xám Khói (Slate Grey)', desc: 'Phong cách tối giản', color: '#94A3B8' },
  ];

  const flowersList = [
    { 
      name: 'Hoa hồng pastel', 
      meaning: 'Sự dịu dàng, tinh tế và tình yêu nhẹ nhàng.', 
      img: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=400' 
    },
    { 
      name: 'Hoa tulip trắng', 
      meaning: 'Sự thuần khiết, lòng vị tha và khởi đầu mới.', 
      img: 'https://images.unsplash.com/photo-1520302823751-e305d2d46487?q=80&w=400' 
    },
    { 
      name: 'Hoa lưu ly', 
      meaning: 'Những kỷ niệm đẹp và lòng chung thủy sắc son.', 
      img: 'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?q=80&w=400' 
    },
    { 
      name: 'Hoa hướng dương', 
      meaning: 'Năng lượng tích cực và sự ngưỡng mộ.', 
      img: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?q=80&w=400' 
    },
    { 
      name: 'Hoa Ly', 
      meaning: 'Sự thanh cao, sang trọng và quý phái.', 
      img: 'https://images.unsplash.com/photo-1589136932470-738980f7454a?q=80&w=400' 
    },
    { 
      name: 'Hoa đồng tiền', 
      meaning: 'Niềm vui, sự may mắn và tài lộc dồi dào.', 
      img: 'https://images.unsplash.com/photo-1518709414768-a88981a4515d?q=80&w=400' // Updated to multicolored gerbera as requested
    },
  ];

  const filteredOptions = useMemo(() => {
    const list = design.base === 'Bình hoa' ? vaseOptions : wrapOptions;
    if (!searchTerm) return list;
    return list.filter(opt => 
      opt.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (opt.desc && opt.desc.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [design.base, searchTerm]);

  const filteredFlowers = useMemo(() => {
    if (!searchTerm) return flowersList;
    return flowersList.filter(f => 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      f.meaning.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleNext = async () => {
    if (step === 3) {
      setLoading(true);
      try {
        const promptSugg: FlowerSuggestion = {
          name: design.name || 'Personalized Mix',
          flowers: design.flowers,
          meaning: `${form.style} Aesthetic`,
          reason: `Tuyệt tác mang phong cách ${form.style} với dáng ${form.shape}, kiến tạo riêng cho bạn.`,
          suggestedMessage: 'Gửi trọn tinh hoa trong từng đường nét.'
        };
        
        const img = await geminiService.generateBouquetImage(promptSugg);
        if (img) setGeneratedImg(img);
        setAiAnalysis(promptSugg);
        setStep(4);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    } else {
      setStep(step + 1);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-10 bg-white">
        <div className="relative mb-12">
          <div className="w-24 h-24 border-[3px] border-slate-100 border-t-[#005187] rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-2xl animate-pulse">🌸</span>
          </div>
        </div>
        <h2 className="text-xl font-black text-[#005187] text-center uppercase tracking-[0.2em] mb-4">AI Designer Mix</h2>
        <p className="text-slate-400 text-[11px] font-bold text-center uppercase tracking-[0.2em] max-w-[280px] leading-loose animate-pulse">
          Đang hiện thực hóa thiết kế của bạn thành mẫu 3D sống động...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF9FF] flex flex-col overflow-hidden">
      <header className="px-6 pt-10 pb-4 flex items-center shrink-0">
        <button onClick={onBack} className="p-3 bg-white rounded-full shadow-sm text-[#005187] active:scale-90 transition-transform">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="flex-1 text-center font-bold text-[#005187] text-xl tracking-[0.2em] uppercase font-dancing italic">Designer AI</h2>
        <div className="w-11"></div>
      </header>

      {step <= 3 && (
        <div className="px-10 py-4 shrink-0 flex justify-center space-x-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ${step >= s ? 'w-8 bg-[#005187]' : 'w-4 bg-slate-200'}`} />
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-6 custom-scrollbar pb-10">
        {step === 1 && (
          <div className="flex flex-col h-full animate-fadeIn pt-4">
            <div className="bg-white rounded-[24px] p-5 mb-8 shadow-sm border border-slate-50 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-[#D1D3FF] flex items-center justify-center shrink-0 text-xl shadow-inner">🤖</div>
              <p className="text-[#005187] font-bold text-[12px] leading-relaxed">
                Hãy chọn phần nền (bình hoặc giấy gói) cho tuyệt tác của bạn nhé ✨
              </p>
            </div>

            <div className="flex bg-white rounded-[22px] p-1.5 mb-8 shadow-sm border border-slate-50 relative">
              <button 
                onClick={() => setDesign({...design, base: 'Bình hoa'})} 
                className={`flex-1 py-4 rounded-[18px] font-black text-[10px] uppercase tracking-widest transition-all z-10 ${design.base === 'Bình hoa' ? 'text-white' : 'text-slate-400'}`}
              >
                🏺 Bình Nghệ Thuật
              </button>
              <button 
                onClick={() => setDesign({...design, base: 'Giấy gói hoa'})} 
                className={`flex-1 py-4 rounded-[18px] font-black text-[10px] uppercase tracking-widest transition-all z-10 ${design.base === 'Giấy gói hoa' ? 'text-white' : 'text-slate-400'}`}
              >
                🎁 Giấy gói
              </button>
              <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#005187] rounded-[18px] transition-all duration-500 shadow-xl ${design.base === 'Bình hoa' ? 'left-1.5' : 'left-[50%]'}`} />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
               {filteredOptions.map(opt => (
                 <button 
                  key={opt.id} 
                  onClick={() => setDesign({...design, wrapper: opt.name})}
                  className={`bg-white rounded-[28px] p-3 shadow-lg border-2 transition-all flex flex-col group text-left relative overflow-hidden ${design.wrapper === opt.name ? 'border-[#A7A9FF] scale-[1.02]' : 'border-white hover:border-indigo-50'}`}
                 >
                   <div className="relative aspect-[3/4] rounded-[22px] overflow-hidden mb-3 bg-slate-50">
                     {design.base === 'Giấy gói hoa' ? (
                       <div className="w-full h-full" style={{ backgroundColor: (opt as any).color }} />
                     ) : (
                       <img src={(opt as any).img} className="w-full h-full object-cover" alt={opt.name} />
                     )}
                   </div>
                   <div className="px-1">
                      <h5 className="font-black text-[#005187] text-[11px] mb-0.5 truncate uppercase tracking-tight">{opt.name}</h5>
                      <p className="text-[9px] text-slate-400 font-bold leading-tight line-clamp-1">{(opt as any).desc || 'Chất liệu cao cấp'}</p>
                   </div>
                 </button>
               ))}
            </div>

            <button onClick={() => setStep(2)} className="w-full bg-[#FF5CA8] text-white font-black py-6 rounded-[32px] shadow-2xl active:scale-[0.98] transition-all uppercase tracking-[0.2em] text-[12px]">Tiếp tục chọn hoa</button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col animate-fadeIn pt-4">
            <div className="bg-white rounded-[24px] p-5 mb-6 shadow-sm border border-slate-50 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-[#D1D3FF] flex items-center justify-center shrink-0 text-xl shadow-inner">🤖</div>
              <p className="text-[#005187] font-bold text-[12px] leading-snug">
                Hãy chọn những loại hoa bạn muốn cắm vào thiết kế này nhé?
              </p>
            </div>

            <div className="relative mb-8">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <input 
                type="text" 
                placeholder="Tìm kiếm loài hoa..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 outline-none text-[12px] shadow-sm font-medium text-slate-600 border border-slate-50"
              />
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-12 mb-12 px-1">
              {filteredFlowers.map(f => {
                const isSelected = design.flowers.includes(f.name);
                return (
                  <div key={f.name} className="flex flex-col">
                    <h4 className="text-center mb-3 font-black text-[#005187] text-[11px] uppercase tracking-tight h-8 flex items-center justify-center">
                      {f.name}
                    </h4>
                    <button 
                      onClick={() => {
                        const exists = design.flowers.includes(f.name);
                        setDesign({...design, flowers: exists ? design.flowers.filter(item => item !== f.name) : [...design.flowers, f.name]});
                      }}
                      className="bg-white rounded-[32px] p-2 shadow-xl border border-white/50 relative w-full aspect-square transition-all active:scale-95 hover:shadow-indigo-100 mb-4"
                    >
                      <div className="w-full h-full rounded-[24px] overflow-hidden bg-slate-50 shadow-inner">
                        <img src={f.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={f.name} />
                      </div>
                      <div className={`absolute -top-1 -right-1 w-9 h-9 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${isSelected ? 'bg-indigo-500 text-white rotate-45' : 'bg-[#FF5CA8] text-white'}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                    </button>
                    <p className="text-center text-[9px] text-slate-400 font-bold leading-tight px-1 italic line-clamp-2 h-7 overflow-hidden">
                      {f.meaning}
                    </p>
                  </div>
                );
              })}
            </div>

            <button 
              disabled={design.flowers.length === 0} 
              onClick={() => setStep(3)} 
              className={`w-full font-black py-6 rounded-[32px] shadow-2xl transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-[12px] ${design.flowers.length > 0 ? 'bg-[#005187] text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
            >
              Tiếp tục thiết kế (Đã chọn {design.flowers.length})
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col space-y-8 animate-fadeIn pt-4">
            <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-50 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-[#D1D3FF] flex items-center justify-center shrink-0 shadow-inner">🤖</div>
              <p className="text-[#005187] font-bold text-[12px] leading-relaxed">Chọn phong cách bạn muốn AI thiết kế nhé.</p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-[#005187] uppercase tracking-widest pl-2">Aesthetic Vibes</h4>
              <div className="flex flex-wrap gap-3">
                {['Sang Trọng', 'Thanh Lịch', 'Tối Giản', 'Lãng Mạn'].map(s => (
                  <button key={s} onClick={() => setForm({...form, style: s})} className={`px-5 py-4 rounded-full text-[10px] font-black border-2 transition-all ${form.style === s ? 'bg-[#005187] text-white border-[#005187] shadow-lg' : 'bg-white text-slate-400 border-slate-100 shadow-sm'}`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-[#005187] uppercase tracking-widest pl-2">Dáng bó nghệ thuật</h4>
              <div className="space-y-3">
                {[
                  { label: 'Bó dọc tự nhiên', desc: 'Dáng rủ, thanh thoát hiện đại' },
                  { label: 'Bó tròn bồng bềnh', desc: 'Bồng bềnh, nhiều lớp lụa' }
                ].map(sh => (
                  <button key={sh.label} onClick={() => setForm({...form, shape: sh.label})} className={`w-full flex items-center space-x-4 p-6 rounded-[28px] border-2 transition-all ${form.shape === sh.label ? 'bg-white border-pink-400 shadow-md' : 'bg-white border-slate-50'}`}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.shape === sh.label ? 'border-pink-500' : 'border-slate-200'}`}>
                      {form.shape === sh.label && <div className="w-2.5 h-2.5 bg-pink-500 rounded-full" />}
                    </div>
                    <div className="text-left">
                      <p className="text-[12px] font-black text-[#005187] uppercase">{sh.label}</p>
                      <p className="text-[9px] text-slate-400 font-bold">{sh.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleNext} className="w-full bg-[#FF5CA8] text-white font-black py-6 rounded-[32px] shadow-2xl shadow-pink-100 uppercase tracking-[0.2em] text-[12px]">Khởi tạo mẫu 3D</button>
          </div>
        )}

        {step >= 4 && (
          <div className="flex flex-col animate-fadeIn pt-2">
            <div className="bg-white rounded-[48px] shadow-2xl p-7 mb-10 border border-white">
               <div className="aspect-[3/4] rounded-[36px] overflow-hidden mb-8 bg-slate-50 shadow-inner">
                  <img src={generatedImg || 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800'} className="w-full h-full object-cover" alt="AI Design Result" />
               </div>
               <div className="text-center px-2">
                 <h3 className="text-2xl font-black text-[#005187] mb-4 tracking-tighter uppercase">{poeticName}</h3>
                 <div className="bg-[#005187] rounded-full inline-block px-4 py-1.5 mb-6">
                   <p className="text-[9px] text-white font-black uppercase tracking-widest">Aesthetic: {form.style} {form.shape}</p>
                 </div>
                 <p className="text-[12px] text-slate-500 font-medium leading-relaxed mb-8 px-4 italic">"{aiAnalysis?.reason || 'Tuyệt tác của bạn đã hoàn thành với độ hoàn thiện tuyệt đối.'}"</p>
                 
                 <div className="bg-slate-50 rounded-[28px] p-6 text-left border border-slate-100 mb-2">
                    <h5 className="text-[9px] font-black text-[#005187] uppercase tracking-widest mb-3">Thông số thiết kế:</h5>
                    <div className="flex flex-wrap gap-2">
                       {design.flowers.map(f => (
                         <span key={f} className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 border border-slate-200">#{f}</span>
                       ))}
                       <span className="bg-pink-50 px-3 py-1 rounded-full text-[10px] font-bold text-[#FF5CA8] border border-pink-100">#{design.wrapper}</span>
                    </div>
                 </div>
               </div>
            </div>
            
            <button 
              onClick={() => onComplete({...design, name: poeticName, imageUrl: generatedImg || undefined})} 
              className="w-full bg-[#FF5CA8] text-white font-black py-6 rounded-[32px] shadow-2xl shadow-pink-200 flex items-center justify-center space-x-3 active:scale-[0.98] transition-all uppercase tracking-[0.2em] text-[13px]"
            >
              <span>Tìm cửa hàng ngay</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DesignerView;
