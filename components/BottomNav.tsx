
import React from 'react';
import { AppView } from '../types';

interface BottomNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onNavigate }) => {
  const navItems = [
    { view: AppView.HOME, icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { view: AppView.MESSAGES, icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { view: AppView.AI_HUB, icon: 'SEEDLING' }, // Special ID for seedling
    { view: AppView.PROFILE, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { view: AppView.SETTINGS, icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  ];

  const seedlingIcon = (
    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19c-1.1 0-2-.9-2-2 0-.3.1-.5.2-.7L9 15c-1.7 0-3-1.3-3-3s1.3-3 3-3c.3 0 .5.1.8.2L11 8c0-1.7 1.3-3 3-3s3 1.3 3 3c0 .3-.1.5-.2.7l1.2 1.3c1.7 0 3 1.3 3 3s-1.3 3-3 3c-.3 0-.5-.1-.8-.2L16 17c0 1.1-.9 2-2 2h-2z" />
    </svg>
  );

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-[#EFEEFF]/95 backdrop-blur-sm flex justify-around items-center py-4 px-6 z-50 rounded-[32px] shadow-2xl border border-white/30">
      {navItems.map((item) => {
        const isActive = activeView === item.view;
        
        return (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`transition-all duration-300 flex items-center justify-center ${
              isActive 
                ? 'w-14 h-14 bg-white rounded-full shadow-lg -translate-y-2 text-[#005187]' 
                : 'text-[#005187]/60 hover:text-[#005187]'
            }`}
          >
            {item.icon === 'SEEDLING' ? seedlingIcon : (
              <svg className="w-6 h-6" fill={isActive ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={isActive ? 0 : 2} d={item.icon} />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
