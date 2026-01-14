
import React, { useState } from 'react';
import { 
  Wifi, 
  Bluetooth, 
  Moon, 
  Bell, 
  Lock, 
  User, 
  Cpu, 
  Search,
  X,
  ChevronRight,
  MousePointer2,
  Sparkles,
  Smartphone,
  Image as ImageIcon
} from 'lucide-react';
import { WALLPAPERS, WallpaperTheme } from '../constants';

interface SettingsAppProps {
  onSetWallpaper?: (theme: WallpaperTheme) => void;
}

const SettingsApp: React.FC<SettingsAppProps> = ({ onSetWallpaper }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState<'main' | 'gestures' | 'wallpaper'>('main');

  const settingsGroups = [
    {
      title: "Connections",
      items: [
        { icon: <Wifi size={20} className="text-blue-500" />, label: "Wi-Fi", detail: "Connected to OneCore_5G" },
        { icon: <Bluetooth size={20} className="text-blue-600" />, label: "Bluetooth", detail: "On" },
      ]
    },
    {
      title: "Personalization",
      items: [
        { icon: <Bell size={20} className="text-orange-500" />, label: "Sounds and vibration", detail: "Silent" },
        { icon: <Moon size={20} className="text-purple-500" />, label: "Display", detail: "Dark mode, 120Hz" },
        { 
          icon: <ImageIcon size={20} className="text-green-500" />, 
          label: "Wallpaper and style", 
          detail: "Dynamic blur, Accent colors",
          onClick: () => setActiveView('wallpaper')
        },
      ]
    },
    {
      title: "Security & Privacy",
      items: [
        { icon: <Lock size={20} className="text-yellow-500" />, label: "Lock screen", detail: "Fingerprint, Face" },
        { 
          icon: <Cpu size={20} className="text-indigo-500" />, 
          label: "Advanced features", 
          detail: "Gestures, Galaxy AI",
          onClick: () => setActiveView('gestures')
        },
      ]
    }
  ];

  const gestureOptions = [
    { label: "Double tap Home", current: "Toggle Dark Mode", icon: <MousePointer2 size={18} /> },
    { label: "Long press Nav Pill", current: "Open Galaxy AI", icon: <Sparkles size={18} /> },
    { label: "Swipe Pill Left/Right", current: "Switch Recent Apps", icon: <Smartphone size={18} /> },
  ];

  if (activeView === 'gestures') {
    return (
      <div className="h-full bg-[#f4f4f4] dark:bg-zinc-950 flex flex-col text-black dark:text-white">
        <div className="p-8 pt-12">
          <button onClick={() => setActiveView('main')} className="flex items-center space-x-2 text-blue-500 mb-6 font-bold">
            <X size={20} />
            <span>Advanced features</span>
          </button>
          <h1 className="text-4xl font-light mb-8">Gestures</h1>
          
          <div className="space-y-4">
             <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 ml-4">Interaction Gestures</p>
             <div className="bg-white dark:bg-zinc-900 rounded-[32px] overflow-hidden shadow-sm border border-black/5 dark:border-white/5">
                {gestureOptions.map((opt, i) => (
                  <div key={i} className={`p-5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer ${i !== gestureOptions.length - 1 ? 'border-b border-black/5 dark:border-white/5' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-blue-500">
                        {opt.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{opt.label}</p>
                        <p className="text-[10px] opacity-40">{opt.current}</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="opacity-20" />
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeView === 'wallpaper') {
    return (
      <div className="h-full bg-[#f4f4f4] dark:bg-zinc-950 flex flex-col text-black dark:text-white overflow-y-auto">
        <div className="p-8 pt-12">
          <button onClick={() => setActiveView('main')} className="flex items-center space-x-2 text-blue-500 mb-6 font-bold">
            <X size={20} />
            <span>Personalization</span>
          </button>
          <h1 className="text-4xl font-light mb-8">Wallpaper</h1>
          
          <div className="grid grid-cols-2 gap-4">
            {WALLPAPERS.map((wp) => (
              <div 
                key={wp.id} 
                className="flex flex-col space-y-2 cursor-pointer group"
                onClick={() => onSetWallpaper?.(wp)}
              >
                <div className="aspect-[9/16] rounded-3xl overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all shadow-lg relative">
                  <img src={wp.url} alt={wp.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/10 group-active:bg-black/30 transition-colors" />
                </div>
                <div className="px-2">
                  <p className="text-sm font-bold">{wp.name}</p>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest">{wp.tailwind} Theme</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const filteredGroups = settingsGroups.map(group => ({
    ...group,
    items: group.items.filter(item => 
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.detail.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  return (
    <div className="h-full bg-[#f4f4f4] dark:bg-zinc-950 flex flex-col text-black dark:text-white overflow-y-auto">
      <div className="p-8 pt-12 pb-4">
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-light">Settings</h1>
            <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center">
              <User size={20} />
            </div>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30 dark:text-white/30" size={20} />
          <input 
            type="text"
            placeholder="Search settings..."
            className="w-full h-12 bg-white dark:bg-zinc-900 rounded-2xl pl-12 pr-12 text-black dark:text-white placeholder-black/30 dark:placeholder-white/40 outline-none border border-black/5 dark:border-white/5 shadow-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 px-6 pb-12 space-y-8">
        {filteredGroups.length > 0 ? (
          filteredGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 ml-4">{group.title}</p>
              <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm border border-black/5 dark:border-white/5">
                {group.items.map((item: any, iIdx) => (
                  <div 
                      key={iIdx} 
                      onClick={item.onClick}
                      className={`p-4 flex items-center space-x-4 hover:bg-black/5 active:bg-black/10 dark:hover:bg-white/5 transition-colors cursor-pointer ${iIdx !== group.items.length - 1 ? 'border-b border-black/5 dark:border-white/5' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{item.label}</p>
                      <p className="text-[10px] opacity-40">{item.detail}</p>
                    </div>
                    {item.onClick && <ChevronRight size={16} className="opacity-20" />}
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : null}
      </div>
    </div>
  );
};

export default SettingsApp;
