
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wifi, Bluetooth, Moon, Volume2, Sun, Maximize, Plane, 
  Battery, ShieldAlert, ChevronDown, Flashlight, Smartphone, 
  Scan, MoreVertical, Cast, Music2, Settings, Power
} from 'lucide-react';

interface QuickSettingsProps {
  onClose: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  accentTailwind: string;
}

const QuickSettings: React.FC<QuickSettingsProps> = ({ onClose, isDarkMode, onToggleDarkMode, accentTailwind }) => {
  const [activeToggles, setActiveToggles] = useState<string[]>(['Wi-Fi', 'Bluetooth', 'Sound']);

  const toggleSetting = (label: string) => {
    if (label === 'Dark mode') return onToggleDarkMode();
    setActiveToggles(prev => 
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
    if (window.navigator.vibrate) window.navigator.vibrate(10);
  };

  const getActiveColor = () => {
    const map: Record<string, string> = { violet: 'bg-violet-500', blue: 'bg-blue-500', rose: 'bg-rose-500', amber: 'bg-amber-500' };
    return map[accentTailwind] || 'bg-blue-500';
  };

  return (
    <motion.div 
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      className="absolute inset-0 z-[120] glass-dark flex flex-col p-6 pt-12 overflow-y-auto no-scrollbar"
    >
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8 px-2">
        <div className="text-white/60 text-sm font-medium">12:45 PM • Tue, Oct 25</div>
        <div className="flex space-x-5 text-white/80">
          <Power size={20} />
          <Settings size={20} />
          <MoreVertical size={20} />
        </div>
      </div>

      {/* Primary Toggles (Wi-Fi & Bluetooth) */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {['Wi-Fi', 'Bluetooth'].map((label) => (
          <motion.div 
            key={label}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleSetting(label)}
            className={`h-16 rounded-3xl flex items-center px-4 space-x-4 transition-all ${activeToggles.includes(label) ? getActiveColor() : 'bg-white/10 text-white/60'}`}
          >
            <div className={`p-2 rounded-full ${activeToggles.includes(label) ? 'bg-white/20' : 'bg-white/5'}`}>
              {label === 'Wi-Fi' ? <Wifi size={22} /> : <Bluetooth size={22} />}
            </div>
            <span className="text-sm font-bold text-white">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* 4x3 Grid Toggles */}
      <div className="bg-white/5 rounded-[32px] p-5 grid grid-cols-4 gap-y-6 mb-4 border border-white/5">
        {[
          { icon: <Volume2 size={20} />, label: 'Sound' },
          { icon: <Maximize size={20} />, label: 'Rotation' },
          { icon: <Flashlight size={20} />, label: 'Flashlight' },
          { icon: <Plane size={20} />, label: 'Flight' },
          { icon: <Moon size={20} />, label: 'Dark mode' },
          { icon: <Battery size={20} />, label: 'Power' },
          { icon: <ShieldAlert size={20} />, label: 'Privacy' },
          { icon: <Scan size={20} />, label: 'NFC' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center">
            <motion.div 
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleSetting(item.label)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                (item.label === 'Dark mode' ? isDarkMode : activeToggles.includes(item.label)) 
                  ? getActiveColor() 
                  : 'bg-white/10 text-white/60'
              }`}
            >
              {item.icon}
            </motion.div>
            <span className="mt-2 text-[10px] text-white/60 font-medium">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Sliders Area */}
      <div className="bg-white/5 rounded-[32px] p-5 space-y-6 mb-6 border border-white/5">
        <div className="flex items-center space-x-4">
          <Sun size={18} className="text-white/40" />
          <div className="flex-1 h-10 bg-white/10 rounded-full relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-3/4 bg-white/90 rounded-full shadow-lg" />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Volume2 size={18} className="text-white/40" />
          <div className="flex-1 h-10 bg-white/10 rounded-full relative overflow-hidden">
            <div className={`absolute inset-y-0 left-0 w-1/2 rounded-full shadow-lg ${getActiveColor()}`} />
          </div>
        </div>
      </div>

      {/* Media & Device Controls */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white/10 h-12 rounded-full flex items-center justify-center space-x-2 text-white text-xs font-bold">
          <Smartphone size={16} className="opacity-50" />
          <span>Device control</span>
        </div>
        <div className="bg-white/10 h-12 rounded-full flex items-center justify-center space-x-2 text-white text-xs font-bold">
          <Music2 size={16} className="opacity-50" />
          <span>Media output</span>
        </div>
      </div>

      {/* Pull indicator */}
      <div className="mt-auto flex justify-center pb-4" onClick={onClose}>
        <div className="w-12 h-1.5 bg-white/20 rounded-full" />
      </div>
    </motion.div>
  );
};

export default QuickSettings;
