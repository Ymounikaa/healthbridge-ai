import React from 'react';
import {
  PhoneCall,
  Activity,
  MapPin,
  Calendar,
  HeartHandshake,
  FileText,
  FolderHeart,
  MessageSquareText,
  Globe,
  ChevronRight,
  AlertOctagon
} from 'lucide-react';
import { AppRoute, Language, WorkerFeature } from '../types';
import { WORKER_FEATURES } from '../data';
import AudioSpeaker from './AudioSpeaker';

const IconMap: Record<string, React.ComponentType<any>> = {
  PhoneCall,
  Activity,
  MapPin,
  Calendar,
  HeartHandshake,
  FileText,
  FolderHeart,
  MessageSquareText,
};

interface WorkerHomeViewProps {
  selectedLanguage: Language | null;
  phoneNumber: string;
  onFeatureSelect: (route: AppRoute) => void;
  onChangeLanguage: () => void;
}

export default function WorkerHomeView({
  selectedLanguage,
  phoneNumber,
  onFeatureSelect,
  onChangeLanguage,
}: WorkerHomeViewProps) {
  
  // Custom welcoming voice instruction based on selected language
  const getWelcomeAudio = () => {
    switch (selectedLanguage?.code) {
      case 'te':
        return 'హెల్త్‌బ్రిడ్జ్ ఐ కి స్వాగతం. వైద్య సహాయం కోసం క్రింది కార్డులలో ఒకదానిని ఎంచుకోండి.';
      case 'hi':
        return 'हेल्थब्रिज एआई में आपका स्वागत है। चिकित्सा सहायता के लिए नीचे दिए गए कार्डों में से किसी एक को चुनें।';
      default:
        return 'Welcome to HealthBridge AI. Please select any of the service cards below to get healthcare support.';
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-4 px-4" id="worker-home-container">
      
      {/* Polished Compact Welcome back Section */}
      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-sm mb-6 relative overflow-hidden">
        {/* Decorative backdrop */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-x-12 -translate-y-12 pointer-events-none"></div>
        
        <div className="flex items-start justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-blue-100 text-xs font-bold uppercase tracking-widest block">
                Patient Dashboard
              </span>
              <span className="bg-white/15 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white">
                {selectedLanguage?.nativeName || 'English'}
              </span>
            </div>
            
            <h2 className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight mt-1">
              Welcome Back, Patient
            </h2>
            
            <p className="text-blue-100 text-xs mt-1.5 font-medium flex items-center gap-1.5">
              <span>Mobile:</span>
              <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-white">{phoneNumber || '9876543210'}</span>
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <AudioSpeaker text={getWelcomeAudio()} size={16} className="bg-white/10 text-white rounded-full" />
          </div>
        </div>

        {/* Quick actions row */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-blue-100">
          <button
            onClick={() => onFeatureSelect('emergency')}
            className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 active:scale-95 px-3 py-1.5 rounded-xl font-extrabold transition-all text-white shadow-xs"
            id="quick-emergency-btn"
          >
            <AlertOctagon size={14} />
            <span>EMERGENCY ACCESS</span>
          </button>

          <button
            onClick={onChangeLanguage}
            className="bg-white/15 hover:bg-white/20 active:scale-95 px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all text-white"
            id="change-lang-quick-btn"
          >
            <Globe size={13} />
            <span>Change Language</span>
          </button>
        </div>
      </div>

      {/* Grid Header & Guide */}
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="font-sans font-extrabold text-slate-800 text-lg sm:text-xl">
          Healthcare Services
        </h3>
        <p className="text-xs text-slate-400 font-medium">
          Select a service to open
        </p>
      </div>

      {/* Grid of services without speaker icon on card titles/covers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="features-grid">
        {WORKER_FEATURES.map((feat) => {
          const IconComponent = IconMap[feat.icon] || Activity;
          const isEmergency = feat.id === 'emergency';

          return (
            <div
              key={feat.id}
              onClick={() => onFeatureSelect(feat.id)}
              className={`p-5 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 select-none group active:scale-98 ${
                isEmergency
                  ? 'bg-red-50 border-red-200 hover:border-red-400 shadow-xs'
                  : 'bg-white border-slate-150 hover:border-blue-600 shadow-xs'
              }`}
              id={`feature-card-${feat.id}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onFeatureSelect(feat.id);
                }
              }}
            >
              {/* Top Row: Icon */}
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl ${
                  isEmergency ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  <IconComponent size={22} className="stroke-[2.5]" />
                </div>
              </div>

              {/* Text Description */}
              <div>
                <h4 className={`font-sans font-bold text-sm transition-colors flex items-center justify-between ${
                  isEmergency ? 'text-red-800' : 'text-slate-800 group-hover:text-blue-600'
                }`}>
                  <span>{feat.englishName}</span>
                  <ChevronRight size={14} className={`transition-all ${
                    isEmergency ? 'text-red-400 group-hover:translate-x-0.5' : 'text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5'
                  }`} />
                </h4>
                
                {/* Secondary translation display */}
                {selectedLanguage?.code !== 'en' && feat.nativeName && (
                  <span className={`block text-[11px] font-semibold mt-0.5 font-sans ${isEmergency ? 'text-red-700/80' : 'text-slate-500'}`}>
                    {feat.nativeName.split(' / ')[selectedLanguage?.code === 'te' ? 0 : 1] || feat.nativeName}
                  </span>
                )}
                
                <p className={`text-[10px] leading-relaxed mt-2 line-clamp-2 ${isEmergency ? 'text-red-700/60' : 'text-slate-400'}`}>
                  {feat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global persistent footer bar */}
      <div className="mt-8 p-4 bg-slate-100 rounded-xl border border-slate-200/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <Globe size={16} className="text-slate-400" />
          <span className="text-xs text-slate-600 font-semibold">
            Current Language: <span className="text-blue-600 font-bold">{selectedLanguage?.nativeName || 'English'}</span>
          </span>
        </div>
        <button
          onClick={onChangeLanguage}
          className="text-xs bg-white text-blue-600 border border-slate-200 hover:bg-blue-50 active:scale-95 transition-all font-bold px-4 py-2 rounded-xl shadow-xs"
          id="change-language-footer-btn"
        >
          Change Language / భాష మార్చండి
        </button>
      </div>
    </div>
  );
}
