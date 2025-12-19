
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface InsightsViewProps {
  onBack: () => void;
}

const InsightsView: React.FC<InsightsViewProps> = ({ onBack }) => {
  const data = [
    { name: 'Yêu', value: 400, color: '#ec4899' },
    { name: 'Cảm ơn', value: 300, color: '#6366f1' },
    { name: 'Xin lỗi', value: 200, color: '#f59e0b' },
    { name: 'Kỷ niệm', value: 278, color: '#8b5cf6' },
    { name: 'Lễ hội', value: 189, color: '#10b981' },
  ];

  return (
    <div className="min-h-screen bg-white p-6">
      <header className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 bg-slate-50 rounded-full text-slate-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="flex-1 text-center font-bold text-slate-700 uppercase tracking-widest text-sm">Emotion Data Layer</h2>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-pink-50 p-4 rounded-3xl">
          <h4 className="text-[10px] text-pink-400 font-bold uppercase mb-1">Emotion Score</h4>
          <span className="text-2xl font-bold text-pink-600">8.9/10</span>
        </div>
        <div className="bg-indigo-50 p-4 rounded-3xl">
          <h4 className="text-[10px] text-indigo-400 font-bold uppercase mb-1">Sentiment High</h4>
          <span className="text-2xl font-bold text-indigo-600">Lãng mạn</span>
        </div>
      </div>

      <div className="bg-slate-50 rounded-[40px] p-6 mb-8">
        <h3 className="text-sm font-bold text-slate-700 mb-6 uppercase tracking-wider">Tần suất cảm xúc tháng này</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Insight cho nhà cung cấp</h3>
        <div className="space-y-3">
          {[
            { title: 'Tối ưu tồn kho', desc: 'Nhu cầu hoa Hồng Pastel dự kiến tăng 20% trong tuần tới do mùa cưới.', icon: '📦' },
            { title: 'Hỗ trợ nhà vườn', desc: 'Dữ liệu cho thấy xu hướng hoa Đồng Tiền màu cam đang thịnh hành.', icon: '🧑‍🌾' },
            { title: 'Dự báo phân phối', desc: 'Khu vực Quận 1 đang có nhu cầu cao về các bó hoa "Xin lỗi".', icon: '🚚' }
          ].map((insight, idx) => (
            <div key={idx} className="flex items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <span className="text-2xl mr-4">{insight.icon}</span>
              <div>
                <h5 className="font-bold text-slate-700 text-xs">{insight.title}</h5>
                <p className="text-[10px] text-slate-400 leading-tight mt-1">{insight.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
