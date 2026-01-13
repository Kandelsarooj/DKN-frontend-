
import React from 'react';
// @ts-ignore - Link fallback for NavLink in duplicate component
import { Link, useLocation } from 'react-router-dom';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();

  const getNavItemClasses = (path: string) => {
    const isActive = location.pathname === path;
    return `flex items-center space-x-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-indigo-600' : 'hover:bg-slate-800'}`;
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold tracking-tight text-indigo-400">VELION <span className="text-white">DYNAMICS</span></h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-1">Digital Knowledge Network</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <Link to="/" className={getNavItemClasses('/')}>
            <span className="text-sm font-medium">Dashboard</span>
          </Link>
          <Link to="/grid" className={getNavItemClasses('/grid')}>
            <span className="text-sm font-medium">Knowledge Grid</span>
          </Link>
          {user?.role === UserRole.CONSULTANT && (
            <Link to="/upload" className={getNavItemClasses('/upload')}>
              <span className="text-sm font-medium">Submit Asset</span>
            </Link>
          )}
          {(user?.role === UserRole.KNOWLEDGE_CHAMPION || user?.role === UserRole.COMPLIANCE_OFFICER) && (
            <Link to="/review" className={getNavItemClasses('/review')}>
              <span className="text-sm font-medium">Review Queue</span>
            </Link>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50 space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold shrink-0">
              {user?.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-400 uppercase">{user?.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full text-left text-[10px] text-rose-400 hover:text-rose-300 font-bold uppercase tracking-widest px-2 py-1 border border-rose-900/50 rounded hover:bg-rose-900/20 transition-all"
          >
            Logout session
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
