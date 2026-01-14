
import React from 'react';
import { motion } from 'framer-motion';
import { APPS } from '../constants';
import AppIcon from './AppIcon';
import { AppID } from '../types';
import { CloudSun, Calendar as CalendarIcon, Battery } from 'lucide-react';

interface HomeScreenProps {
  onAppClick: (id: AppID) => void;
  onSwipeUp: () => void;
  isBlurred: boolean;
  accentTailwind: string;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onAppClick, onSwipeUp, isBlurred, accentTailwind }) => {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        staggerChildren: 0.03,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className={`flex-1 w-full pt-16 pb-32 px-6 flex flex-col items-center overflow-y-auto no-scrollbar origin-center transition-all duration-500 ${isBlurred ? 'blur-2xl scale-90 opacity-20 pointer-events-none' : ''}`}
    >
      {/* Smart Widgets Row */}
      <div className="w-full max-w-sm grid grid-cols-2 gap-4 mb-8">
        <motion.div 
          variants={itemVariants}
          whileTap={{ scale: 0.95 }}
          className="glass h-40 rounded-[32px] p-5 flex flex-col justify-between text-white shadow-xl"
        >
          <div className="flex justify-between items-start">
            <CloudSun size={28} className="text-yellow-400" />
            <div className="text-right">
              <span className="text-[10px] font-bold opacity-40 uppercase tracking-tighter">Seoul</span>
              <div className="text-lg font-bold leading-none">24°</div>
            </div>
          </div>
          <div>
            <div className="text-3xl font-light tracking-tight">Mostly Sunny</div>
            <div className="text-[9px] font-bold opacity-40 uppercase mt-1 tracking-widest">UV Index: 4 Low</div>
          </div>
        </motion.div>
        
        <motion.div 
          variants={itemVariants}
          whileTap={{ scale: 0.95 }}
          className="glass h-40 rounded-[32px] p-5 flex flex-col justify-between text-white shadow-xl"
        >
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
               <Battery size={20} className="text-green-400" />
            </div>
            <span className="text-[10px] font-black opacity-40">SYSTEM</span>
          </div>
          <div className="space-y-1">
            <div className="text-sm font-bold">OneCore Battery</div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mt-2">
               <div className="h-full bg-green-400 w-[85%] rounded-full" />
            </div>
            <div className="text-[10px] opacity-40 font-bold">85% • 14h remaining</div>
          </div>
        </motion.div>
      </div>

      {/* Main App Grid */}
      <div className="w-full max-w-sm grid grid-cols-4 gap-y-8 gap-x-4">
        {APPS.slice(0, 16).map(app => (
          <motion.div key={app.id} variants={itemVariants}>
            <AppIcon app={app} onClick={onAppClick} />
          </motion.div>
        ))}
      </div>

      {/* Swipe Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        className="mt-auto mb-4 flex flex-col items-center cursor-pointer"
        onClick={onSwipeUp}
      >
        <div className="w-10 h-1 bg-white/40 rounded-full" />
      </motion.div>
    </motion.div>
  );
};

export default HomeScreen;
