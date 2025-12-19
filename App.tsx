
import React, { useState } from 'react';
import { AppView, EmotionInput, FlowerSuggestion, DesignState, Store } from './types';
import LoginView from './views/LoginView';
import HomeView from './views/HomeView';
import EmotionAIView from './views/EmotionAIView';
import DesignerView from './views/DesignerView';
import StoresView from './views/StoresView';
import QRMemoryView from './views/QRMemoryView';
import InsightsView from './views/InsightsView';
import ProfileView from './views/ProfileView';
import MessagesView from './views/MessagesView';
import AIHubView from './views/AIHubView';
import CheckoutView from './views/CheckoutView';
import SuccessView from './views/SuccessView';
import SettingsView from './views/SettingsView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [suggestion, setSuggestion] = useState<FlowerSuggestion | null>(null);
  const [design, setDesign] = useState<DesignState | null>(null);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);

  const navigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LOGIN:
        return <LoginView onLogin={() => navigate(AppView.HOME)} />;
      case AppView.HOME:
        return <HomeView onStartAI={() => navigate(AppView.AI_HUB)} />;
      case AppView.AI_HUB:
        return (
          <AIHubView 
            onStartEmotionAI={() => navigate(AppView.EMOTION_AI)}
            onStartAIMix={() => {
              setSuggestion(null);
              navigate(AppView.DESIGNER);
            }}
          />
        );
      case AppView.EMOTION_AI:
        return (
          <EmotionAIView 
            onComplete={(sug, finalDesign) => {
              setSuggestion(sug);
              setDesign(finalDesign);
              navigate(AppView.STORES);
            }} 
            onBack={() => navigate(AppView.AI_HUB)}
          />
        );
      case AppView.DESIGNER:
        return (
          <DesignerView 
            suggestion={suggestion}
            onComplete={(finalDesign) => {
              setDesign(finalDesign);
              navigate(AppView.STORES);
            }}
            onBack={() => navigate(AppView.AI_HUB)}
          />
        );
      case AppView.STORES:
        return (
          <StoresView 
            design={design}
            onSelectStore={(store) => {
              setSelectedStore(store);
              navigate(AppView.CHECKOUT);
            }}
            onBack={() => navigate(AppView.DESIGNER)}
          />
        );
      case AppView.CHECKOUT:
        return (
          <CheckoutView 
            design={design}
            store={selectedStore}
            onConfirm={() => navigate(AppView.SUCCESS)}
            onBack={() => navigate(AppView.STORES)}
          />
        );
      case AppView.SUCCESS:
        return (
          <SuccessView 
            design={design}
            onHome={() => navigate(AppView.HOME)} 
            onQR={() => navigate(AppView.QR_MEMORY)} 
          />
        );
      case AppView.QR_MEMORY:
        return <QRMemoryView onBack={() => navigate(AppView.PROFILE)} />;
      case AppView.INSIGHTS:
        return <InsightsView onBack={() => navigate(AppView.PROFILE)} />;
      case AppView.PROFILE:
        return <ProfileView 
          onNavigateAI={() => navigate(AppView.AI_HUB)} 
          onNavigateQR={() => navigate(AppView.QR_MEMORY)} 
          onNavigateInsights={() => navigate(AppView.INSIGHTS)}
          onNavigateSettings={() => navigate(AppView.SETTINGS)}
        />;
      case AppView.SETTINGS:
        return <SettingsView onLogout={() => navigate(AppView.LOGIN)} onBack={() => navigate(AppView.PROFILE)} />;
      case AppView.MESSAGES:
        return <MessagesView onBack={() => navigate(AppView.HOME)} onNavigateAI={() => navigate(AppView.AI_HUB)} />;
      default:
        return <HomeView onStartAI={() => navigate(AppView.AI_HUB)} />;
    }
  };

  const showNav = ![AppView.LOGIN, AppView.CHECKOUT, AppView.SUCCESS].includes(currentView);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {renderView()}
      </div>
      
      {showNav && (
        <BottomNav 
          activeView={currentView} 
          onNavigate={navigate} 
        />
      )}
    </div>
  );
};

export default App;
