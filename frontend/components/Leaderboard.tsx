
import React, { useState, useMemo } from 'react';
import { User, UserRole } from '../types';

interface LeaderboardProps {
  users: User[];
  currentUser: User | null;
}

const getRoleDisplay = (role: UserRole) => {
  switch (role) {
    case UserRole.KNOWLEDGE_CHAMPION: return 'Manager';
    case UserRole.COMPLIANCE_OFFICER: return 'Auditor';
    case UserRole.CONSULTANT: return 'Consultant';
    case UserRole.SYSTEM_ADMIN: return 'System Admin';
    default: return (role as string).replace('_', ' ');
  }
};

const Leaderboard: React.FC<LeaderboardProps> = ({ users, currentUser }) => {
  const [regionFilter, setRegionFilter] = useState('All');

  const sortedUsers = useMemo(() => {
    return users
      .filter(u => regionFilter === 'All' || u.region === regionFilter)
      .sort((a, b) => b.points - a.points);
  }, [users, regionFilter]);

  return (
    <div className="space-y-12 animate-fadeIn pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-slate-200 pb-12">
        <div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tight">Hall of Fame</h2>
          <p className="text-slate-500 mt-4 text-lg font-medium max-w-xl">Recognition for the firm's most impactful contributors and curators.</p>
        </div>
        
        <div className="flex bg-slate-100 p-2 rounded-2xl gap-2">
          {['All', 'EMEA', 'AMER', 'APAC'].map(r => (
            <button 
              key={r}
              onClick={() => setRegionFilter(r)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${regionFilter === r ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </header>

      <div className="max-w-5xl mx-auto space-y-6">
        {sortedUsers.map((user, index) => (
          <div 
            key={user.id} 
            className={`group relative bg-white p-8 rounded-[32px] border transition-all flex items-center justify-between ${user.id === currentUser?.id ? 'border-indigo-600 bg-indigo-50 shadow-2xl scale-[1.02] z-10' : 'border-slate-100 shadow-sm hover:shadow-xl'}`}
          >
            <div className="flex items-center gap-10">
              <span className={`text-4xl font-black italic tracking-tighter w-14 ${index === 0 ? 'text-amber-500' : index === 1 ? 'text-slate-300' : index === 2 ? 'text-orange-300' : 'text-slate-100'}`}>
                {index + 1}
              </span>
              <div className="flex items-center gap-6">
                <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center text-xl font-black text-white shadow-xl ${index === 0 ? 'bg-slate-950' : 'bg-indigo-600'}`}>
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <p className="text-xl font-black text-slate-900 leading-none">{user.name}</p>
                    {user.id === currentUser?.id && (
                      <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-[8px] font-black uppercase tracking-widest">You</span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">{getRoleDisplay(user.role)} • {user.region}</p>
                </div>
              </div>
            </div>

            <div className="text-right">
              <p className="text-4xl font-black text-indigo-600 tracking-tighter leading-none">{user.points}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Network Points</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
