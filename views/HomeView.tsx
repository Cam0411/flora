
import React from 'react';

interface HomeViewProps {
  onStartAI: () => void;
}

// Define ProductCard props interface
interface ProductCardProps {
  product: any;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <div className="bg-white rounded-[24px] p-3 shadow-md border border-slate-50 flex flex-col group transition-transform active:scale-[0.98]">
    <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden mb-3">
      <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
      {product.discount && (
        <div className="absolute top-2 right-2 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-sm">
          <span className="text-red-500 text-[9px] font-black">{product.discount}</span>
        </div>
      )}
      <div className="absolute bottom-2 right-2 w-7 h-7 bg-white/90 backdrop-blur rounded-lg p-1.5 shadow-md flex items-center justify-center border border-white/20">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-full h-full text-slate-700">
          <path d="M3 3h6v6H3V3zM15 3h6v6h-6V3zM3 15h6v6H3v-6zM15 15h6v6h-6v-6zM7 7h.01M17 7h.01M7 17h.01" />
        </svg>
      </div>
    </div>
    <div className="text-center flex-1 flex flex-col justify-between">
      <h5 className="font-bold text-[#005187] text-[13px] mb-1 truncate">{product.name}</h5>
      <div className="flex items-center justify-center space-x-1 mb-2">
         <span className="text-yellow-400 text-[10px]">★</span>
         <span className="text-[#005187] font-black text-[10px]">{product.rating}</span>
         <span className="text-slate-400 font-bold text-[9px] ml-2">Đã bán {product.sold}</span>
      </div>
      <div className="flex flex-col items-center mb-3">
        <span className="text-red-500 font-black text-[14px] leading-none">{product.price}</span>
        {product.oldPrice && (
          <span className="text-blue-300 text-[10px] line-through font-bold mt-1">{product.oldPrice}</span>
        )}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
        <div className="bg-[#E2F9EB] text-[#27AE60] px-2 py-1 rounded-lg flex items-center space-x-1 scale-90 origin-left">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="font-black text-[9px] whitespace-nowrap">{product.delivery}</span>
        </div>
        <div className="flex items-center space-x-0.5 text-slate-800 scale-90 origin-right">
          <svg className="w-3 h-3 text-slate-900" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
          <span className="font-black text-[9px] uppercase tracking-tighter">{product.location}</span>
        </div>
      </div>
    </div>
  </div>
);

const HomeView: React.FC<HomeViewProps> = ({ onStartAI }) => {
  const categories = [
    { name: 'Dịp tặng', icon: '🎁' },
    { name: 'Chủ đề', icon: '🎨' },
    { name: 'Xu hướng', icon: '📈' },
    { name: 'Giá trị', icon: '💎' },
    { name: 'Khác', icon: '✨' },
  ];

  const mainProducts = [
    { name: 'Serene Bloom', price: '266.000đ', oldPrice: '380.000đ', discount: '-30%', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=400', rating: '4.9', sold: '1200+', delivery: '1 giờ', location: 'TP. HCM' },
    { name: 'Blush of Dawn', price: '356.000đ', oldPrice: '480.000đ', discount: '-30%', image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?q=80&w=400', rating: '4.9', sold: '1200+', delivery: '3 giờ', location: 'TP. HCM' },
    { name: 'Graceful Love', price: '266.000đ', oldPrice: '380.000đ', discount: '-30%', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=400', rating: '4.9', sold: '1350+', delivery: '1 giờ', location: 'TP. HCM' },
    { name: 'Morning Grace', price: '266.000đ', oldPrice: '380.000đ', discount: '-30%', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=400', rating: '4.9', sold: '1205+', delivery: '1 giờ', location: 'TP. HCM' },
    { name: 'Silent Promise', price: '356.000đ', oldPrice: '480.000đ', discount: '-30%', image: 'https://images.unsplash.com/photo-1550983092-24732c4d98ee?q=80&w=400', rating: '4.9', sold: '1105', delivery: '3 giờ', location: 'TP. HCM' },
    { name: 'Serene Bloom', price: '356.000đ', oldPrice: '480.000đ', discount: '-30%', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=400', rating: '4.9', sold: '1304', delivery: '3 giờ', location: 'TP. HCM' },
  ];

  const suggestedProducts = [
    { name: 'Moonlit Promise', price: '450.000đ', oldPrice: '', discount: '', image: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?q=80&w=400', rating: '4.9', sold: '1256+', delivery: '3 giờ', location: 'TP. HCM' },
    { name: 'Fresh Blue Youth', price: '500.000đ', oldPrice: '', discount: '', image: 'https://images.unsplash.com/photo-1525310238806-371544066950?q=80&w=400', rating: '4.9', sold: '1260+', delivery: '3 giờ', location: 'TP. HCM' },
  ];

  return (
    <div className="bg-[#F8F4FF] min-h-screen pb-32">
      {/* Header Profile Section */}
      <div className="px-5 pt-8 pb-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm bg-white">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
          </div>
          <div>
            <h2 className="text-[#005187] font-black text-[15px] leading-tight">Motoo thích hoa</h2>
            <div className="bg-[#FFF9C4] px-2 py-0.5 rounded-full inline-block mt-0.5">
               <span className="text-[#FBC02D] text-[8px] font-black uppercase tracking-tighter">Thành viên vàng</span>
            </div>
          </div>
        </div>
        <div className="flex space-x-3">
          <div className="p-2.5 bg-white rounded-full shadow-sm text-[#005187] relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          </div>
          <div className="p-2.5 bg-white rounded-full shadow-sm text-[#005187]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-5 mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input 
            type="text" 
            placeholder="Tìm kiếm sản phẩm" 
            className="w-full bg-white rounded-2xl py-4 pl-12 pr-12 outline-none text-[14px] shadow-sm font-medium text-slate-600 border border-slate-50"
          />
          <div className="absolute inset-y-0 right-4 flex items-center">
            <svg className="w-5 h-5 text-[#005187]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
          </div>
        </div>
      </div>

      {/* Hero Promotion Banner */}
      <div className="px-5 mb-8">
        <div className="relative rounded-[32px] overflow-hidden aspect-[16/9] shadow-xl group cursor-pointer" onClick={onStartAI}>
          <img src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=1200" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="banner" />
          <div className="absolute inset-0 bg-gradient-to-r from-pink-100/60 to-transparent flex flex-col justify-center p-8">
            <h2 className="text-[#005187] font-dancing text-3xl font-bold mb-1 italic">Blush Whisper</h2>
            <p className="text-[#005187] text-[10px] font-bold max-w-[180px] leading-tight mb-4">Lơi thì thầm của sắc hồng - gửi yêu thương ngọt ngào đến người bạn trân quý.<br/><span className="italic">Đặt ngay hôm nay để nhận ưu đãi 10%!</span></p>
            <button className="bg-[#005187] text-white text-[10px] font-black px-8 py-2.5 rounded-full w-fit uppercase tracking-widest shadow-lg">Đặt ngay</button>
          </div>
          {/* Banner Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-1.5">
             <div className="w-4 h-1.5 bg-[#005187] rounded-full"></div>
             <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
             <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
             <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Category Section */}
      <div className="px-5 mb-8">
        <div className="flex justify-between items-center mb-5">
          <h4 className="font-black text-[#005187] uppercase tracking-wider text-[14px]">Danh mục</h4>
          <button className="text-slate-400 text-[10px] font-bold">Xem tất cả >>></button>
        </div>
        <div className="grid grid-cols-5 gap-2">
           {categories.map((cat, i) => (
             <div key={i} className="flex flex-col items-center space-y-2">
               <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-xl">
                 {cat.icon}
               </div>
               <span className="text-[10px] font-bold text-[#005187] leading-tight">{cat.name}</span>
             </div>
           ))}
        </div>
      </div>

      {/* Offers Section */}
      <div className="px-5 mb-8">
        <div className="flex justify-between items-center mb-5">
          <h4 className="font-black text-[#005187] uppercase tracking-wider text-[14px]">Ưu đãi hôm nay</h4>
          <button className="text-slate-400 text-[10px] font-bold">Xem tất cả >>></button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {mainProducts.map((p, i) => <ProductCard key={i} product={p} />)}
        </div>
      </div>

      {/* Recommendations Section */}
      <div className="px-5">
        <div className="flex justify-between items-center mb-5">
          <h4 className="font-black text-[#005187] uppercase tracking-wider text-[14px]">Gợi ý sản phẩm</h4>
          <button className="text-slate-400 text-[10px] font-bold">Xem tất cả >>></button>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {suggestedProducts.map((p, i) => <ProductCard key={i} product={p} />)}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center space-x-1.5">
          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
          <div className="w-4 h-1.5 bg-[#005187] rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
