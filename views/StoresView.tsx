
import React from 'react';
import { DesignState, Store } from '../types';

interface StoresViewProps {
  design: DesignState | null;
  onSelectStore: (store: Store) => void;
  onBack: () => void;
}

const StoresView: React.FC<StoresViewProps> = ({ design, onSelectStore, onBack }) => {
  const stores: Store[] = [
    { id: '1', name: 'GreenPetal Studio', specialty: 'Chuyên hoa sứ, tông pastel, hot trend', price: 500000, rating: 4.8, distance: '1.2 km', image: 'https://images.unsplash.com/photo-1519340241574-2dec3962472b?q=80&w=400' },
    { id: '2', name: 'EcoBloom Florist', specialty: 'Chuyên thiết kế hoa tặng sự kiện', price: 450000, rating: 4.9, distance: '3.4 km', image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?q=80&w=400' },
    { id: '3', name: 'Bloom&Kind', specialty: 'Xưởng làm hoa nghệ thuật hiện đại', price: 399000, rating: 4.5, distance: '2.7 km', image: 'https://images.unsplash.com/photo-1550983092-24732c4d98ee?q=80&w=400' },
    { id: '4', name: 'Lumiere Flora', specialty: 'Phong cách tối giản và thanh lịch', price: 499000, rating: 4.9, distance: '5.1 km', image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?q=80&w=400' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6FF] flex flex-col">
      {/* Header */}
      <header className="px-6 pt-10 pb-6 flex items-center shrink-0">
        <button 
          onClick={onBack} 
          className="p-3 bg-white rounded-full shadow-sm text-[#005187] active:scale-90 transition-transform"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="flex-1 text-center text-[#005187] font-black uppercase tracking-widest text-lg">Cửa hàng đề xuất</h2>
        <div className="w-11"></div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-24">
        {/* Bot Suggestion Card */}
        <div className="bg-white rounded-[32px] p-6 mb-8 flex items-center space-x-5 shadow-sm border border-white">
          <div className="w-14 h-14 bg-[#E9D5FF] rounded-full flex items-center justify-center flex-shrink-0 text-3xl shadow-inner">
            🤖
          </div>
          <div className="flex-1">
             <p className="text-[12px] text-[#005187] font-bold leading-relaxed italic">
               Dựa trên thiết kế độc bản của bạn, Flowera gợi ý các cửa hàng có tay nghề thực hiện tốt nhất:
             </p>
          </div>
        </div>

        {/* Store List */}
        <div className="space-y-6">
          {stores.map(store => (
            <div key={store.id} className="bg-white rounded-[40px] p-8 shadow-xl shadow-indigo-50/50 border border-white flex flex-col relative group transition-all active:scale-[0.98]">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1 pr-4">
                  <h3 className="font-black text-[#005187] text-lg mb-2">{store.name}</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">{store.specialty}</p>
                  
                  <div className="flex items-center space-x-6 mb-4">
                     <div className="flex items-center space-x-1.5">
                       <span className="text-yellow-400 text-lg">★</span>
                       <span className="text-[#005187] font-black text-sm">{store.rating}</span>
                     </div>
                     <div className="flex items-center space-x-1.5 text-slate-400 font-bold text-xs">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <span>{store.distance}</span>
                     </div>
                  </div>

                  <p className="text-[#F43F5E] font-black text-xl mb-6">{store.price.toLocaleString()}đ</p>
                </div>
                
                <div className="w-20 h-20 bg-slate-50 rounded-full overflow-hidden shadow-inner border-2 border-white shrink-0">
                  <img src={store.image} className="w-full h-full object-cover" alt={store.name} />
                </div>
              </div>
              
              <button 
                onClick={() => onSelectStore(store)}
                className="w-full bg-[#005187] text-white font-black py-5 rounded-[24px] text-[12px] shadow-lg active:scale-[0.97] transition-all uppercase tracking-[0.2em]"
              >
                Đặt tại cửa hàng này
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoresView;
