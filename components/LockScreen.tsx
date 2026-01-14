
import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Fingerprint } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
  time: Date;
  accentColor: string;
}

const LockScreen: React.FC<LockScreenProps> = ({ onUnlock, time, accentColor }) => {
  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const dateStr = time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.32, 0, 0.67, 0] }}
      className="absolute inset-0 z-[200] flex flex-col items-center justify-between py-24 px-8"
      onClick={onUnlock}
    >
      <div className="text-center">
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white space-y-2"
        >
          <div className="text-8xl font-thin tracking-tighter flex justify-center">
            <span>{hours}</span>
            <span className="mx-2 opacity-30">:</span>
            <span>{minutes}</span>
          </div>
          <div className="text-lg font-medium opacity-70">{dateStr}</div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="flex flex-col items-center text-white"
      >
        <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-4">
          <Fingerprint size={40} style={{ color: accentColor }} />
        </div>
        <p className="text-xs uppercase tracking-widest font-bold opacity-50">Swipe up or Touch to Unlock</p>
      </motion.div>

      <div className="absolute top-12 flex items-center space-x-2 text-white/40 text-xs">
        <Lock size={12} />
        <span>OneCore Secure</span>
      </div>
    </motion.div>
  );
};

export default LockScreen;
