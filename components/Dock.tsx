
import React from 'react';
import { motion } from 'framer-motion';
import { APPS } from '../constants';
import AppIcon from './AppIcon';
import { AppID } from '../types';

interface DockProps {
  onAppClick: (id: AppID) => void;
  activeApp: AppID | null;
  uiOpacity: number;
  blurIntensity: number;
}

const Dock: React.FC<DockProps> = ({ onAppClick, activeApp, uiOpacity, blurIntensity }) => {
  const dockApps = [APPS[3], APPS[4], APPS[5], APPS[0]]; // Phone, Messages, Browser, Gemini

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[360px] px-4 z-[40]">
      <motion.div 
        animate={{ 
          y: activeApp ? 100 : 0,
          opacity: activeApp ? 0 : 1
        }}
        className="rounded-[40px] p-4 flex justify-between items-center transition-all duration-500"
        style={{
          backgroundColor: `rgba(255, 255, 255, ${uiOpacity})`,
          backdropFilter: `blur(${blurIntensity}px) saturate(180%)`,
          WebkitBackdropFilter: `blur(${blurIntensity}px) saturate(180%)`,
          border: `1px solid rgba(255, 255, 255, ${uiOpacity + 0.05})`
        }}
      >
        {dockApps.map(app => (
          <AppIcon key={app.id} app={app} onClick={onAppClick} showLabel={false} size="md" />
        ))}
      </motion.div>
    </div>
  );
};

export default Dock;
