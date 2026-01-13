
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  isLiveSync?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, isLiveSync }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isManager = user?.role === UserRole.KNOWLEDGE_CHAMPION || user?.role === UserRole.SYSTEM_ADMIN || user?.role === UserRole.COMPLIANCE_OFFICER;
  const isAdmin = user?.role === UserRole.SYSTEM_ADMIN;

  const navItem = (path: string, label: string) => {
    const isActive = location.pathname === path;
    return (
      <Link 
        to={path} 
        onClick={() => setIsMobileMenuOpen(false)}
        className={`flex items-center space-x-4 p-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40 font-bold' : 'text-slate-500 hover:bg-slate-800 hover:text-white'}`}
      >
        <span className="text-sm font-semibold tracking-tight">{label}</span>
      </Link>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans selection:bg-indigo-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 bg-slate-950 text-white flex-col shrink-0 shadow-2xl relative z-50">
        <div className="p-10 pb-6 border-b border-white/5">
          <h1 className="text-2xl font-black tracking-tighter">VELION<span className="text-indigo-500">.</span>HUB</h1>
          <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500 font-black mt-2">KNOWLEDGE NETWORK</p>
        </div>
        
        <nav className="flex-1 p-6 space-y-8 overflow-y-auto">
          {/* Explore Section */}
          <div className="space-y-1">
            <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest px-4 mb-3">EXPLORE</p>
            {navItem('/', 'Home Dashboard')}
            {navItem('/grid', 'Knowledge Library')}
            {navItem('/leaderboard', 'Leaderboard')}
          </div>

          {/* Post Section */}
          <div className="space-y-1 pt-2">
            <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest px-4 mb-3">POST</p>
            {navItem('/upload', 'Share Knowledge')}
          </div>

          {/* Manage Section */}
          {isManager && (
            <div className="space-y-1 pt-2">
              <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest px-4 mb-3">MANAGE</p>
              {isManager && navItem('/review', 'Review Center')}
              {isAdmin && navItem('/admin', 'Admin Hub')}
            </div>
          )}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-8 border-t border-white/5 bg-slate-900/40 backdrop-blur-xl">
          <div className="flex items-center space-x-3 mb-6 p-3 bg-white/5 rounded-2xl border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-xs font-black shadow-lg uppercase">
              {user?.name.charAt(0)}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-xs font-black truncate">{user?.name.toLowerCase().replace(/\s/g, '')}</p>
              <p className="text-[8px] text-slate-500 font-bold uppercase truncate">{user?.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button 
            onClick={onLogout} 
            className="w-full py-3 bg-white/5 hover:bg-rose-500/10 hover:text-rose-400 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all"
          >
            LOGOUT
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative p-6 sm:p-10 lg:p-16">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
