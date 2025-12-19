
import React, { useState } from 'react';

interface MessagesViewProps {
  onBack: () => void;
  onNavigateAI: () => void;
}

const MessagesView: React.FC<MessagesViewProps> = ({ onBack, onNavigateAI }) => {
  const [activeTab, setActiveTab] = useState('tất cả');

  const messages = [
    { name: 'Minh Anh', msg: 'Hôm nay mình gửi bạn bó hoa hồng nhé, nhớ nhận đấy! 🌹', time: 'Vừa xong', unread: 2, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Minh' },
    { name: 'Thu Hà', msg: 'Cảm ơn bạn đã tặng hoa sinh nhật mình, đẹp lắm! 💐', time: '10 phút', unread: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ha' },
    { name: 'Hoàng Long', msg: 'Bạn có shop bán hoa sen đá nào uy tín không?', time: '1 giờ', unread: 1, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Long' },
    { name: 'Hoa Hồng Xinh Official', msg: 'Xin chào, cảm ơn bạn đã tin tưởng và lựa chọn chúng tôi.', time: '08/11', unread: 0, tag: 'Yêu Thích', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=HX' },
    { name: 'Shop Hoa Tươi Đà Lạt', msg: 'Chào bạn, mình thấy bạn đã nhận được hàng. Nếu có gì không hài lòng thì cứ liên hệ cho ta.', time: '15/11', unread: 0, tag: 'Flowera Mall', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=DL' },
    { name: 'FlowerShop Official Store', msg: 'Đơn hàng #12345 của bạn, em đã gửi đơn hàng của mình đi rồi nha. Bạn nhớ đánh giá shop 5 sao nhé !!', time: '08/09', unread: 1, tag: 'Flowera Mall', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=FS' },
  ];

  const tabs = ['Tất cả', 'Bạn bè', 'Shop'];

  return (
    <div className="bg-[#F6F1FF] min-h-screen">
      <div className="px-5 py-8">
        <header className="flex items-center mb-6">
          <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-[#005187]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h2 className="flex-1 text-center font-bold text-[#005187] text-2xl">Tin nhắn</h2>
        </header>

        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input 
            type="text" 
            placeholder="Tìm kiếm tin nhắn..." 
            className="w-full bg-white border-none rounded-2xl py-3 pl-10 pr-4 outline-none text-sm shadow-sm"
          />
        </div>

        <div className="flex space-x-8 border-b border-slate-100 mb-4 px-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`pb-3 text-sm font-bold transition-all ${
                activeTab === tab.toLowerCase() 
                  ? 'text-[#FF5CA8] border-b-2 border-[#FF5CA8]' 
                  : 'text-slate-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          {messages.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-3 p-3 bg-transparent active:bg-white/50 rounded-2xl transition-colors cursor-pointer border-b border-slate-100 last:border-0">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm bg-white">
                  <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                </div>
                {item.unread > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                    {item.unread}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <div className="flex items-center space-x-2 truncate">
                    <h4 className="font-bold text-[#005187] text-sm truncate">{item.name}</h4>
                    {item.tag && (
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-md text-white ${item.tag === 'Yêu Thích' ? 'bg-[#FF5CA8]' : 'bg-[#FF5722]'}`}>
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-400 whitespace-nowrap ml-2">{item.time}</span>
                </div>
                <p className="text-[11px] text-slate-500 truncate leading-tight">{item.msg}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MessagesView;
