
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion';
import { AppID, LauncherState, GestureAction } from './types';
import { APPS, WALLPAPERS, WallpaperTheme } from './constants';
import StatusBar from './components/StatusBar';
import Dock from './components/Dock';
import AppDrawer from './components/AppDrawer';
import QuickSettings from './components/QuickSettings';
import AppWindow from './components/AppWindow';
import HomeScreen from './components/HomeScreen';
import LockScreen from './components/LockScreen';
import RecentsScreen from './components/RecentsScreen';

const App: React.FC = () => {
  const [state, setState] = useState<LauncherState>({
    activeApp: null,
    isDrawerOpen: false,
    isQuickSettingsOpen: false,
    isLocked: true,
    isRecentsOpen: false,
    isDarkMode: true,
    accentColor: WALLPAPERS[0].accent,
    accentTailwind: WALLPAPERS[0].tailwind,
    wallpaperUrl: WALLPAPERS[0].url,
    blurIntensity: WALLPAPERS[0].blur,
    uiOpacity: WALLPAPERS[0].opacity,
    recentAppIds: ['phone', 'messages', 'browser', 'camera'],
    gestures: {
      doubleTapHome: 'toggle_dark_mode',
      longPressPill: 'open_gemini',
      swipeTwoFingerDown: 'quick_settings'
    }
  });

  const dragY = useMotionValue(0);
  const dragX = useMotionValue(0);
  const pillOpacity = useTransform(dragY, [0, -100], [0.7, 1]);
  const pillScale = useTransform(dragY, [0, -150], [1, 1.5]);
  const longPressTimer = useRef<number | null>(null);

  const setWallpaper = useCallback((theme: WallpaperTheme) => {
    setState(prev => ({
      ...prev,
      wallpaperUrl: theme.url,
      accentColor: theme.accent,
      accentTailwind: theme.tailwind,
      blurIntensity: theme.blur,
      uiOpacity: theme.opacity
    }));
  }, []);

  const toggleDrawer = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      isDrawerOpen: !prev.isDrawerOpen,
      isRecentsOpen: false 
    }));
  }, []);

  const openApp = useCallback((appId: AppID) => {
    setState(prev => {
      const newRecents = [appId, ...prev.recentAppIds.filter(id => id !== appId)].slice(0, 8);
      return { 
        ...prev, 
        activeApp: appId, 
        isDrawerOpen: false, 
        isRecentsOpen: false,
        recentAppIds: newRecents 
      };
    });
  }, []);

  const closeApp = useCallback(() => {
    setState(prev => ({ ...prev, activeApp: null, isRecentsOpen: false }));
  }, []);

  const removeRecent = useCallback((appId: AppID) => {
    setState(prev => ({
      ...prev,
      recentAppIds: prev.recentAppIds.filter(id => id !== appId)
    }));
  }, []);

  const clearRecents = useCallback(() => {
    setState(prev => ({
      ...prev,
      recentAppIds: [],
      isRecentsOpen: false
    }));
  }, []);

  const toggleRecents = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      isRecentsOpen: !prev.isRecentsOpen,
      isDrawerOpen: false,
      activeApp: null 
    }));
  }, []);

  const unlock = useCallback(() => {
    setState(prev => ({ ...prev, isLocked: false }));
  }, []);

  const toggleQuickSettings = useCallback((open: boolean) => {
    setState(prev => ({ ...prev, isQuickSettingsOpen: open }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState(prev => ({ ...prev, isDarkMode: !prev.isDarkMode }));
  }, []);

  const executeAction = useCallback((action: GestureAction) => {
    switch (action) {
      case 'toggle_dark_mode': toggleDarkMode(); break;
      case 'open_drawer': toggleDrawer(); break;
      case 'open_recents': toggleRecents(); break;
      case 'open_settings': openApp('settings'); break;
      case 'open_gemini': openApp('gemini'); break;
      case 'lock_device': setState(prev => ({ ...prev, isLocked: true })); break;
      case 'quick_settings': toggleQuickSettings(true); break;
      default: break;
    }
  }, [toggleDarkMode, toggleDrawer, toggleRecents, openApp, toggleQuickSettings]);

  // App switching logic (swipe pill left/right)
  const switchApp = useCallback((direction: 'next' | 'prev') => {
    if (state.recentAppIds.length < 2) return;
    const currentIndex = state.activeApp ? state.recentAppIds.indexOf(state.activeApp) : -1;
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % state.recentAppIds.length;
    } else {
      nextIndex = (currentIndex - 1 + state.recentAppIds.length) % state.recentAppIds.length;
    }
    openApp(state.recentAppIds[nextIndex]);
  }, [state.activeApp, state.recentAppIds, openApp]);

  // Time ticker
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Handle gesture navigation logic
  const handleDragEnd = (_: any, info: any) => {
    const swipeDistanceY = info.offset.y;
    const swipeDistanceX = info.offset.x;
    
    // Vertical Gestures
    if (swipeDistanceY < -120) {
      toggleRecents();
    } else if (swipeDistanceY < -30) {
      if (state.activeApp || state.isRecentsOpen || state.isDrawerOpen) {
        setState(prev => ({
          ...prev,
          activeApp: null,
          isRecentsOpen: false,
          isDrawerOpen: false
        }));
      }
    }

    // Horizontal Gestures (Pill Swipe to Switch)
    if (Math.abs(swipeDistanceX) > 60 && Math.abs(swipeDistanceY) < 30) {
      if (swipeDistanceX > 0) switchApp('prev');
      else switchApp('next');
    }
  };

  const handlePillLongPressStart = () => {
    longPressTimer.current = window.setTimeout(() => {
      executeAction(state.gestures.longPressPill);
    }, 600);
  };

  const handlePillLongPressEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  return (
    <div className={`relative w-full h-screen overflow-hidden bg-black select-none ${state.isDarkMode ? 'dark' : ''}`}>
      {/* Background Wallpaper */}
      <motion.div 
        initial={false}
        animate={{ 
          scale: state.activeApp || state.isRecentsOpen ? 1.25 : 1.05,
          filter: (state.activeApp || state.isRecentsOpen || state.isDrawerOpen) ? 'blur(60px) brightness(0.6)' : 'blur(0px) brightness(1)',
        }}
        transition={{ type: 'spring', stiffness: 80, damping: 20, mass: 1 }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${state.wallpaperUrl})` }}
      />

      <AnimatePresence mode="wait">
        {state.isLocked ? (
          <LockScreen key="lockscreen" onUnlock={unlock} time={time} accentColor={state.accentColor} />
        ) : (
          <motion.div 
            key="launcher-root"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="relative w-full h-full flex flex-col"
            onDoubleClick={() => executeAction(state.gestures.doubleTapHome)}
          >
            <StatusBar time={time} onSwipeDown={() => toggleQuickSettings(true)} accentColor={state.accentColor} />
            
            <HomeScreen 
              onAppClick={openApp} 
              onSwipeUp={toggleDrawer}
              isBlurred={!!state.activeApp || state.isDrawerOpen || state.isRecentsOpen}
              accentTailwind={state.accentTailwind}
            />

            <Dock onAppClick={openApp} activeApp={state.activeApp || state.isRecentsOpen ? 'gemini' : null} uiOpacity={state.uiOpacity} blurIntensity={state.blurIntensity} />

            <AnimatePresence>
              {state.isDrawerOpen && (
                <AppDrawer 
                  key="drawer" 
                  onClose={toggleDrawer} 
                  onAppClick={openApp}
                  recentAppIds={state.recentAppIds}
                  accentTailwind={state.accentTailwind}
                  uiOpacity={state.uiOpacity}
                  blurIntensity={state.blurIntensity}
                />
              )}
              
              {state.isRecentsOpen && (
                <RecentsScreen 
                  key="recents"
                  recentAppIds={state.recentAppIds}
                  onAppClick={openApp}
                  onRemoveRecent={removeRecent}
                  onClearAll={clearRecents}
                  onClose={() => setState(prev => ({ ...prev, isRecentsOpen: false }))}
                />
              )}

              {state.isQuickSettingsOpen && (
                <QuickSettings 
                  key="quicksettings" 
                  isDarkMode={state.isDarkMode}
                  onToggleDarkMode={toggleDarkMode}
                  onClose={() => toggleQuickSettings(false)} 
                  accentTailwind={state.accentTailwind}
                  uiOpacity={state.uiOpacity}
                  blurIntensity={state.blurIntensity}
                />
              )}

              {state.activeApp && (
                <AppWindow 
                  key={`window-${state.activeApp}`}
                  appId={state.activeApp} 
                  onClose={closeApp} 
                  accentTailwind={state.accentTailwind}
                  setWallpaper={setWallpaper}
                  uiOpacity={state.uiOpacity}
                  blurIntensity={state.blurIntensity}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {!state.isLocked && (
        <motion.div 
          drag
          dragConstraints={{ top: -200, bottom: 0, left: -50, right: 50 }}
          dragElastic={0.4}
          onDragEnd={handleDragEnd}
          onMouseDown={handlePillLongPressStart}
          onMouseUp={handlePillLongPressEnd}
          onTouchStart={handlePillLongPressStart}
          onTouchEnd={handlePillLongPressEnd}
          style={{ y: dragY, x: dragX, opacity: pillOpacity, scale: pillScale }}
          animate={{
            width: (state.activeApp || state.isRecentsOpen) ? 140 : 80,
            opacity: state.isDrawerOpen ? 0 : 0.7,
            backgroundColor: (state.activeApp || state.isRecentsOpen) ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.4)'
          }}
          whileTap={{ scale: 0.9, width: 160 }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 h-1.5 rounded-full cursor-pointer z-[150] transition-all duration-300 backdrop-blur-md shadow-lg border border-white/10"
          onClick={() => {
            if (state.activeApp) closeApp();
            else if (state.isRecentsOpen) setState(prev => ({ ...prev, isRecentsOpen: false }));
            else if (state.isDrawerOpen) toggleDrawer();
          }}
        />
      )}
    </div>
  );
};

export default App;
