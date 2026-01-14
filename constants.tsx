
import React from 'react';
import { 
  Cpu, 
  Image as ImageIcon, 
  Settings, 
  Camera, 
  Globe, 
  FileText, 
  Phone, 
  MessageCircle,
  Clock,
  Calendar,
  Calculator,
  FolderOpen,
  MapPin,
  ShoppingBag,
  Mail
} from 'lucide-react';
import { AppMetadata } from './types';

export const APPS: AppMetadata[] = [
  { id: 'gemini', name: 'Galaxy AI', icon: 'sparkles', color: 'bg-gradient-to-br from-blue-500 to-purple-600', iconComponent: <Cpu className="text-white" size={30} /> },
  { id: 'phone', name: 'Phone', icon: 'phone', color: 'bg-green-500', iconComponent: <Phone className="text-white" size={30} /> },
  { id: 'messages', name: 'Messages', icon: 'message', color: 'bg-sky-400', iconComponent: <MessageCircle className="text-white" size={30} /> },
  { id: 'browser', name: 'Internet', icon: 'globe', color: 'bg-indigo-500', iconComponent: <Globe className="text-white" size={30} /> },
  { id: 'camera', name: 'Camera', icon: 'camera', color: 'bg-zinc-800', iconComponent: <Camera className="text-white" size={30} /> },
  { id: 'gallery', name: 'Gallery', icon: 'image', color: 'bg-orange-500', iconComponent: <ImageIcon className="text-white" size={30} /> },
  { id: 'clock', name: 'Clock', icon: 'clock', color: 'bg-violet-600', iconComponent: <Clock className="text-white" size={30} /> },
  { id: 'calendar', name: 'Calendar', icon: 'calendar', color: 'bg-red-500', iconComponent: <Calendar className="text-white" size={30} /> },
  { id: 'calculator', name: 'Calculator', icon: 'calculator', color: 'bg-teal-600', iconComponent: <Calculator className="text-white" size={30} /> },
  { id: 'files', name: 'My Files', icon: 'folder', color: 'bg-amber-500', iconComponent: <FolderOpen className="text-white" size={30} /> },
  { id: 'maps', name: 'Maps', icon: 'map', color: 'bg-emerald-500', iconComponent: <MapPin className="text-white" size={30} /> },
  { id: 'store', name: 'Play Store', icon: 'bag', color: 'bg-white', iconComponent: <ShoppingBag className="text-blue-500" size={30} /> },
  { id: 'mail', name: 'Email', icon: 'mail', color: 'bg-red-400', iconComponent: <Mail className="text-white" size={30} /> },
  { id: 'notes', name: 'Notes', icon: 'file', color: 'bg-yellow-500', iconComponent: <FileText className="text-white" size={30} /> },
  { id: 'settings', name: 'Settings', icon: 'settings', color: 'bg-gray-500', iconComponent: <Settings className="text-white" size={30} /> },
];

export interface WallpaperTheme {
  id: string;
  url: string;
  name: string;
  accent: string;
  tailwind: string;
  blur: number;
  opacity: number;
}

export const WALLPAPERS: WallpaperTheme[] = [
  {
    id: 'abstract-purple',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1964',
    name: 'OneCore Original',
    accent: '#8b5cf6',
    tailwind: 'violet',
    blur: 40,
    opacity: 0.12
  },
  {
    id: 'deep-ocean',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1964',
    name: 'Deep Ocean',
    accent: '#0ea5e9',
    tailwind: 'blue',
    blur: 60,
    opacity: 0.2
  },
  {
    id: 'midnight-neon',
    url: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=1964',
    name: 'Midnight Neon',
    accent: '#f43f5e',
    tailwind: 'rose',
    blur: 25,
    opacity: 0.08
  },
  {
    id: 'minimal-sand',
    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1964',
    name: 'Desert Minimal',
    accent: '#f59e0b',
    tailwind: 'amber',
    blur: 15,
    opacity: 0.3
  }
];

export const WALLPAPER_URL = WALLPAPERS[0].url;
