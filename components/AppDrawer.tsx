
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { APPS } from '../constants';
import AppIcon from './AppIcon';
import { Search, MoreVertical, Clock } from 'lucide-react';
import { AppID } from '../types';

interface AppDrawerProps {
  onClose: () => void;
  onAppClick: (id: AppID) => void;
  recentAppIds: AppID[];
  accentTailwind: string;
  uiOpacity: number;
  blurIntensity: number;
}

const AppDrawer: React.FC<AppDrawerProps> = ({ onClose, onAppClick, recentAppIds, accentTailwind, uiOpacity, blurIntensity }) => {
  const [search, setSearch] = useState('');

  const filteredApps = APPS.filter(app => 
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  const recentApps = recentAppIds
    .map(id => APPS.find(a => a.id === id))
    .filter(Boolean)
    .slice(0, 4);

  const textAccentClass = `text-${accentTailwind}-400`;

  const dynamicGlassStyle = {
    backgroundColor: `rgba(255, 255, 255, ${uiOpacity})`,
    backdropFilter: `blur(${blurIntensity}px)`,
    WebkitBackdropFilter: `blur(${blurIntensity}px)`,
    border: `1px solid rgba(255, 255, 255, ${uiOpacity + 0.05})`
  };

  return (
    <motion.div 
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 z-[60] glass-dark flex flex-col px-6 pt-16"
    >
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
        <input 
          type="text"
          placeholder="Search apps..."
          className="w-full h-12 bg-white/10 rounded-2xl pl-12 pr-4 text-white placeholder-white/40 outline-none border border-white/5 focus:bg-white/15 transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />
      </div>

      {/* Recently Used Section */}
      {!search && recentApps.length > 0 && (
        <div className="mb-8">
          <div className="flex justify-between items-center px-1 mb-4">
             <div className="flex items-center space-x-2">
               <Clock size={12} className={textAccentClass} />
               <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Recently Used</span>
             </div>
             <MoreVertical size={14} className="text-white/30" />
          </div>
          <div 
            style={dynamicGlassStyle}
            className="rounded-[32px] p-4 flex justify-around items-center shadow-xl transition-all duration-500"
          >
            {recentApps.map(app => (
              <div key={`recent-${app!.id}`} className="relative group">
                <AppIcon 
                  app={app!} 
                  onClick={onAppClick} 
                  showLabel={false} 
                  size="md" 
                  enableBlur={true}
                />
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-black flex items-center justify-center ${app!.color}`}
                >
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Apps Grid */}
      <div className="flex-1 overflow-y-auto pb-20 no-scrollbar">
        <div className="flex justify-between items-center px-1 mb-6">
           <span className="text-[10px] font-black uppercase tracking-widest text-white/40">All Applications</span>
        </div>
        <div className="grid grid-cols-4 gap-y-10 gap-x-4">
          {filteredApps.map(app => (
            <AppIcon 
              key={app.id} 
              app={app} 
              onClick={onAppClick} 
              enableBlur={true}
            />
          ))}
        </div>
      </div>

      {/* Close Area (Bottom) */}
      <div className="h-20 flex items-center justify-center shrink-0 cursor-pointer" onClick={onClose}>
        <motion.div 
          whileHover={{ width: 80, backgroundColor: 'rgba(255,255,255,0.4)' }}
          className="w-16 h-1.5 bg-white/20 rounded-full transition-all" 
        />
      </div>
    </motion.div>
  );
};

export default AppDrawer;
