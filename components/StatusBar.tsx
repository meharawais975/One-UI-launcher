
import React from 'react';
import { Wifi, Battery, SignalHigh } from 'lucide-react';

interface StatusBarProps {
  time: Date;
  onSwipeDown: () => void;
  accentColor: string;
}

const StatusBar: React.FC<StatusBarProps> = ({ time, onSwipeDown, accentColor }) => {
  const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div 
      className="absolute top-0 left-0 right-0 h-10 px-6 flex items-center justify-between text-white text-xs font-semibold z-[50]"
      onMouseDown={onSwipeDown}
    >
      <div className="flex-1">{timeString}</div>
      
      {/* Dynamic Island Concept */}
      <div className="h-6 w-24 bg-black rounded-full flex items-center justify-center border border-white/10 mx-4">
        <div className="w-1.5 h-1.5 rounded-full animate-pulse mr-2" style={{ backgroundColor: accentColor }} />
        <span className="text-[10px] text-gray-400">OneCore</span>
      </div>

      <div className="flex-1 flex items-center justify-end space-x-2">
        <SignalHigh size={14} />
        <Wifi size={14} />
        <div className="flex items-center space-x-1">
          <span>85%</span>
          <Battery size={14} className="rotate-90" />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
