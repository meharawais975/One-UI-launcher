
import React from 'react';

export type AppID = 
  | 'gemini' 
  | 'gallery' 
  | 'settings' 
  | 'camera' 
  | 'browser' 
  | 'notes' 
  | 'phone' 
  | 'messages'
  | 'clock'
  | 'calendar'
  | 'calculator'
  | 'files'
  | 'maps'
  | 'store'
  | 'mail';

export type GestureAction = 
  | 'none'
  | 'open_drawer'
  | 'open_recents'
  | 'toggle_dark_mode'
  | 'open_settings'
  | 'open_gemini'
  | 'lock_device'
  | 'quick_settings';

export interface GestureSettings {
  doubleTapHome: GestureAction;
  longPressPill: GestureAction;
  swipeTwoFingerDown: GestureAction;
}

export interface AppMetadata {
  id: AppID;
  name: string;
  icon: string;
  color: string;
  iconComponent?: React.ReactNode;
}

export interface LauncherState {
  activeApp: AppID | null;
  isDrawerOpen: boolean;
  isQuickSettingsOpen: boolean;
  isLocked: boolean;
  isRecentsOpen: boolean;
  isDarkMode: boolean;
  accentColor: string;
  accentTailwind: string;
  recentAppIds: AppID[];
  gestures: GestureSettings;
  wallpaperUrl: string;
  blurIntensity: number; // in px
  uiOpacity: number; // 0 to 1
}
