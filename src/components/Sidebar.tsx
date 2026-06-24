import React from 'react';
import { 
  Compass, 
  MessageSquare, 
  Tv, 
  Sparkles, 
  ShieldAlert, 
  Database, 
  Heart,
  Share2,
  Lock,
  User,
  LogOut,
  Bell
} from 'lucide-react';
import { User as UserType } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserType;
  unresolvedReportsCount: number;
}

export default function Sidebar({ activeTab, setActiveTab, currentUser, unresolvedReportsCount }: SidebarProps) {
  const menuItems = [
    { id: 'social', label: 'Social Hub', icon: Compass, badge: null },
    { id: 'chats', label: 'Chats & Calls', icon: MessageSquare, badge: 2 },
    { id: 'reels', label: 'Connect Reels', icon: Tv, badge: null },
    { id: 'ai', label: 'AI Creator Studio', icon: Sparkles, badge: null },
    { id: 'admin', label: 'Admin Moderation', icon: ShieldAlert, badge: unresolvedReportsCount > 0 ? unresolvedReportsCount : null },
    { id: 'architecture', label: 'Architecture & APIs', icon: Database, badge: null },
  ];

  return (
    <aside className="w-80 bg-[#090b11] border-r border-[#1e2330] flex flex-col justify-between h-screen sticky top-0 text-gray-300">
      {/* Top Brand Logo */}
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-white font-extrabold text-xl tracking-wider">C</span>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center">
              ConnectVerse
              <span className="ml-2 text-[10px] uppercase tracking-widest bg-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded font-mono border border-purple-500/30">
                v1.2
              </span>
            </h1>
            <p className="text-xs text-gray-400 font-medium">Unified Next-Gen Protocol</p>
          </div>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-4 space-y-2 py-4">
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-3 mb-2">
          Core Domains
        </p>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-purple-900/40 to-indigo-900/40 text-white border border-purple-500/30 shadow-md shadow-purple-500/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                <IconComponent 
                  className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-purple-400' : 'text-gray-400 group-hover:text-purple-300'
                  }`} 
                />
                <span className="tracking-wide">{item.label}</span>
              </div>
              {item.badge !== null && (
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[11px] font-semibold px-2 py-0.5 rounded-full shadow shadow-pink-500/25">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Status Bar */}
      <div className="p-4 border-t border-[#1e2330] bg-white/[0.01]">
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.displayName}
                className="w-10 h-10 rounded-full border-2 border-purple-500 object-cover"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#090b11] shadow shadow-green-500/40"></span>
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-white flex items-center">
                {currentUser.displayName}
                {currentUser.isVerified && (
                  <span className="ml-1 text-[10px] text-blue-400">✔️</span>
                )}
              </p>
              <p className="text-[10px] text-gray-400 font-mono">@{currentUser.username}</p>
            </div>
          </div>
          <button 
            title="Privacy Guard Settings" 
            className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            <Lock className="w-4 h-4 text-purple-400" />
          </button>
        </div>
        <p className="text-[9px] font-mono text-gray-500 text-center mt-3 tracking-wider">
          SECURE PROTOCOL E2EE ACTIVE
        </p>
      </div>
    </aside>
  );
}
