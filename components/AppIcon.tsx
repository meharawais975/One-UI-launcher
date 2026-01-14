
import React from 'react';
import { motion } from 'framer-motion';
import { AppMetadata } from '../types';

interface AppIconProps {
  app: AppMetadata;
  onClick: (id: any) => void;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const AppIcon: React.FC<AppIconProps> = ({ 
  app, 
  onClick, 
  showLabel = true, 
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  };

  const handlePress = () => {
    if (window.navigator.vibrate) window.navigator.vibrate(5);
    onClick(app.id);
  };

  return (
    <motion.div 
      className="flex flex-col items-center cursor-pointer group select-none"
      onClick={handlePress}
    >
      <motion.div 
        layoutId={`app-window-${app.id}`}
        className={`${sizeClasses[size]} ${app.color} rounded-[20%] flex items-center justify-center shadow-lg relative overflow-hidden`}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 30,
          mass: 0.8
        }}
        whileTap={{ scale: 0.85 }}
      >
        <motion.div 
          layoutId={`app-symbol-${app.id}`}
          className="text-white"
        >
          {app.iconComponent}
        </motion.div>
      </motion.div>
      
      {showLabel && (
        <span className="mt-2 text-[11px] text-white/90 text-center font-medium tracking-tight truncate w-full px-1">
          {app.name}
        </span>
      )}
    </motion.div>
  );
};

export default AppIcon;
