import React from 'react';
import { HeartPulse, Globe, ArrowLeft, LogOut } from 'lucide-react';
import { AppRoute, Language } from '../types';

interface HeaderProps {
  currentRoute: AppRoute;
  selectedLanguage: Language | null;
  userRole: 'worker' | 'doctor' | 'ngo' | null;
  onNavigate: (route: AppRoute) => void;
  onBack?: () => void;
  onLogout: () => void;
  onChangeLanguage: () => void;
}

export default function Header({
  currentRoute,
  selectedLanguage,
  userRole,
  onNavigate,
  onBack,
  onLogout,
  onChangeLanguage,
}: HeaderProps) {
  const isWorkerDashboard = currentRoute === 'worker-home';
  const isLanguageSelection = currentRoute === 'languages';
  const isLogin = currentRoute === 'login';
  
  // Feature screens are sub-screens of worker-home
  const isFeatureScreen = [
    'emergency', 'symptoms', 'hospitals', 'appointments', 
    'camps', 'prescriptions', 'history', 'chat'
  ].includes(currentRoute);

  const getTitle = () => {
    switch (userRole) {
      case 'doctor':
        return 'Doctor Portal';
      case 'ngo':
        return 'NGO Campaign Control';
      default:
        return 'Patient Portal';
    }
  };

  return (
    <header className="bg-white border-b border-slate-150 sticky top-0 z-40 shadow-xs" id="app-header">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left section: Back button or Logo */}
        <div className="flex items-center gap-3">
          {onBack && !isLogin && (
            <button
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors active:scale-95 flex items-center gap-1.5 font-medium text-sm"
              title="Go Back"
              id="back-button"
            >
              <ArrowLeft size={20} />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          {!onBack && !isLogin && (
            <div className="flex items-center gap-2">
              <div className="bg-sky-50 p-1.5 rounded-lg border border-sky-100 text-sky-600">
                <HeartPulse size={20} className="stroke-[2.5]" />
              </div>
              <div>
                <span className="font-display font-bold text-slate-800 tracking-tight block text-sm leading-none sm:text-base">
                  HealthBridge AI
                </span>
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest block mt-0.5">
                  {getTitle()}
                </span>
              </div>
            </div>
          )}

          {isLogin && (
            <div className="flex items-center gap-2">
              <div className="bg-sky-50 p-2 rounded-xl border border-sky-100 text-sky-600 animate-pulse">
                <HeartPulse size={24} className="stroke-[2.5]" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-slate-900 tracking-tight text-lg leading-none">
                  HealthBridge AI
                </h1>
                <p className="text-xs font-medium text-sky-600/80 tracking-wide mt-0.5">
                  Accessible Multilingual Healthcare
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Center/Right section: Context Info / Global Options */}
        <div className="flex items-center gap-2">
          {/* Active Language Badge */}
          {selectedLanguage && !isLogin && !isLanguageSelection && (
            <button
              onClick={onChangeLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold border border-sky-200/50 transition-all active:scale-95"
              title="Change Language"
              id="header-change-lang-btn"
            >
              <Globe size={14} className="animate-spin-slow text-sky-600" />
              <span>{selectedLanguage.nativeName}</span>
            </button>
          )}

          {/* Quick Logout if logged in */}
          {!isLogin && (
            <button
              onClick={onLogout}
              className="p-2 rounded-full hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors active:scale-95"
              title="Sign Out"
              aria-label="Sign Out"
              id="logout-button"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
