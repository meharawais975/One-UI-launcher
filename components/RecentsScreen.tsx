
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppID } from '../types';
import { APPS } from '../constants';
import AppIcon from './AppIcon';
import { Trash2, LayoutGrid, X, AlertCircle } from 'lucide-react';

interface RecentsScreenProps {
  recentAppIds: AppID[];
  onAppClick: (id: AppID) => void;
  onRemoveRecent: (id: AppID) => void;
  onClearAll: () => void;
  onClose: () => void;
}

const APP_SNAPSHOTS: Record<AppID, string> = {
  gemini: 'https://images.unsplash.com/photo-1675557009875-436f09789900?auto=format&fit=crop&q=80&w=400',
  camera: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400',
  gallery: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&q=80&w=400',
  settings: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=400',
  browser: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=400',
  notes: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=400',
  phone: 'https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?auto=format&fit=crop&q=80&w=400',
  messages: 'https://images.unsplash.com/photo-1577563908411-5077b6ac7624?auto=format&fit=crop&q=80&w=400',
  clock: 'https://images.unsplash.com/photo-1508921334112-456b9a68a246?auto=format&fit=crop&q=80&w=400',
  calendar: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=400',
  calculator: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f670?auto=format&fit=crop&q=80&w=400',
  files: 'https://images.unsplash.com/photo-1544391582-2751492207e3?auto=format&fit=crop&q=80&w=400',
  maps: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=400',
  store: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=400',
  mail: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&q=80&w=400',
};

const RecentsScreen: React.FC<RecentsScreenProps> = ({ 
  recentAppIds, 
  onAppClick, 
  onRemoveRecent,
  onClearAll,
  onClose 
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const apps = recentAppIds
    .map(id => APPS.find(a => a.id === id))
    .filter(Boolean);

  const handleClearAllRequest = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (apps.length > 0) {
      setShowConfirm(true);
    }
  };

  const confirmClearAll = () => {
    onClearAll();
    setShowConfirm(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[70] flex flex-col pt-20"
      onClick={onClose}
    >
      {/* Horizontal Card Stack */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden flex items-center px-10 space-x-8 scrollbar-hide no-scrollbar">
        <AnimatePresence mode="popLayout">
          {apps.length > 0 ? (
            apps.map((app, index) => (
              <motion.div
                key={app!.id}
                layout
                initial={{ scale: 0.8, opacity: 0, x: 50 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ 
                  y: -500, 
                  opacity: 0, 
                  scale: 0.85,
                  filter: "blur(20px)"
                }}
                transition={{ 
                  type: 'spring', 
                  stiffness: 300, 
                  damping: 30,
                  layout: { duration: 0.35 }
                }}
                drag="y"
                dragConstraints={{ top: -300, bottom: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.y < -150) {
                    onRemoveRecent(app!.id);
                  }
                }}
                className="shrink-0 w-64 h-[440px] glass-card rounded-[40px] overflow-hidden flex flex-col shadow-2xl relative border border-white/20 group active:scale-95 transition-transform cursor-grab active:cursor-grabbing"
                onClick={(e) => {
                  e.stopPropagation();
                  onAppClick(app!.id);
                }}
              >
                {/* Card Snapshot Content */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={APP_SNAPSHOTS[app!.id]} 
                    alt={`${app!.name} Snapshot`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Card Header (Overlay) */}
                <div className="h-16 flex items-center px-6 space-x-3 bg-black/30 backdrop-blur-xl shrink-0 z-10 border-b border-white/10">
                  <div className={`w-8 h-8 rounded-xl ${app!.color} flex items-center justify-center shadow-lg border border-white/20`}>
                    <div className="scale-75">{app!.iconComponent}</div>
                  </div>
                  <span className="text-white text-[11px] font-black uppercase tracking-widest opacity-90 flex-1 drop-shadow-md">{app!.name}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveRecent(app!.id);
                    }}
                    className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-colors backdrop-blur-md"
                  >
                    <X size={16} />
                  </button>
                </div>
                
                {/* Visual Depth Details */}
                <div className="flex-1 relative z-0">
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="opacity-[0.15] scale-[2] blur-[2px] text-white">
                      {app!.iconComponent}
                    </div>
                  </div>
                </div>

                {/* Glassy reflection and vignetting */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-[1]" />
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-[1]" />
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex flex-col items-center justify-center text-white/30 space-y-6"
            >
              <div className="p-8 glass rounded-full opacity-20 border border-white/20">
                <LayoutGrid size={80} />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.4em] opacity-40">No Apps Running</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Used App Bar (Bottom Row) */}
      <div className="h-48 flex flex-col items-center justify-center space-y-8 px-6 backdrop-blur-sm">
        <div className="flex space-x-8 items-center">
           <button 
             onClick={handleClearAllRequest}
             className="w-14 h-14 rounded-full glass flex items-center justify-center text-white/70 hover:bg-white/30 active:scale-90 transition-all border border-white/20 shadow-xl"
             title="Clear All History"
           >
             <Trash2 size={24} />
           </button>
           
           <div className="glass rounded-[32px] p-3 px-8 flex items-center space-x-8 border border-white/20 shadow-2xl backdrop-blur-2xl">
              {APPS.slice(0, 5).map(app => (
                <div 
                  key={`bar-${app!.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onAppClick(app!.id);
                  }}
                  className="cursor-pointer active:scale-90 transition-transform"
                >
                   <AppIcon app={app!} onClick={() => {}} showLabel={false} size="sm" />
                </div>
              ))}
           </div>

           <button className="w-14 h-14 rounded-full glass flex items-center justify-center text-white/70 hover:bg-white/30 active:scale-90 transition-all border border-white/20 shadow-xl">
             <LayoutGrid size={24} />
           </button>
        </div>

        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClearAllRequest}
          disabled={apps.length === 0}
          className={`px-12 py-4 glass rounded-full text-white text-[10px] font-black uppercase tracking-[0.3em] transition-all border border-white/10 shadow-2xl ${apps.length === 0 ? 'opacity-20 grayscale pointer-events-none' : ''}`}
        >
          Close All Apps
        </motion.button>
      </div>

      {/* Confirmation Dialog */}
      <AnimatePresence>
        {showConfirm && (
          <div className="absolute inset-0 z-[100] flex items-center justify-center px-8 bg-black/20 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="glass-dark w-full max-w-sm rounded-[40px] p-8 flex flex-col items-center text-center shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20">
                <AlertCircle className="text-red-500" size={32} />
              </div>
              <h3 className="text-white text-xl font-bold mb-2">Close all apps?</h3>
              <p className="text-white/60 text-sm mb-8">
                This will close all currently running applications and clear your recent history.
              </p>
              
              <div className="w-full space-y-3">
                <motion.button 
                  whileTap={{ scale: 0.96 }}
                  onClick={confirmClearAll}
                  className="w-full py-4 bg-red-600 hover:bg-red-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg transition-colors"
                >
                  Close All
                </motion.button>
                <motion.button 
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setShowConfirm(false)}
                  className="w-full py-4 glass hover:bg-white/20 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-colors"
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RecentsScreen;
