
import React from 'react';
import { motion } from 'framer-motion';
import { AppID } from '../types';
import GeminiApp from '../apps/GeminiApp';
import CameraApp from '../apps/CameraApp';
import GalleryApp from '../apps/GalleryApp';
import SettingsApp from '../apps/SettingsApp';
import { X } from 'lucide-react';
import { APPS, WallpaperTheme } from '../constants';

interface AppWindowProps {
  appId: AppID;
  onClose: () => void;
  accentTailwind: string;
  setWallpaper: (theme: WallpaperTheme) => void;
}

const AppWindow: React.FC<AppWindowProps> = ({ appId, onClose, accentTailwind, setWallpaper }) => {
  const currentApp = APPS.find(a => a.id === appId);
  
  const renderAppContent = () => {
    switch (appId) {
      case 'gemini': return <GeminiApp />;
      case 'camera': return <CameraApp />;
      case 'gallery': return <GalleryApp />;
      case 'settings': return <SettingsApp onSetWallpaper={setWallpaper} />;
      default: return (
        <div className="flex flex-col items-center justify-center h-full bg-zinc-900 text-white/20">
          <div className="scale-150 mb-4">{currentApp?.iconComponent}</div>
          <p className="font-bold tracking-widest uppercase">{appId}</p>
        </div>
      );
    }
  };

  return (
    <motion.div 
      layoutId={`app-window-${appId}`}
      className="absolute inset-0 z-[100] bg-black overflow-hidden flex flex-col"
      transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.8 }}
    >
      {/* Top Handle / Status Bar Space */}
      <div className="h-12 flex items-center justify-between px-6 bg-black">
        <div className="flex items-center space-x-2">
           <div className="scale-50">{currentApp?.iconComponent}</div>
           <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{currentApp?.name}</span>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20"
        >
          <X size={16} />
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 overflow-hidden"
      >
        {renderAppContent()}
      </motion.div>

      {/* Bottom Nav Pill Handle */}
      <div className="h-8 bg-black flex justify-center items-center">
        <div className="w-32 h-1.5 bg-white/20 rounded-full mb-2" />
      </div>
    </motion.div>
  );
};

export default AppWindow;
