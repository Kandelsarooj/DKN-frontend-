
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { KnowledgeAsset, User, AssetStatus, UserRole } from '../types';
import { getSmartRecommendations, getRegionalIntelligence } from '../geminiService';

interface DashboardProps {
  user: User | null;
  assets: KnowledgeAsset[];
  users: User[];
  isLiveSync?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ user, assets, users, isLiveSync }) => {
  const navigate = useNavigate();
  const [aiRec, setAiRec] = useState<string>("Synthesizing network patterns...");
  const [regionIntel, setRegionIntel] = useState<{ text: string, maps: any[] } | null>(null);
  const [loadingIntel, setLoadingIntel] = useState(false);

  useEffect(() => {
    if (user && assets.length > 0) {
      getSmartRecommendations(user.role, assets).then(setAiRec);
    }
  }, [user, assets]);

  const fetchRegionIntel = async () => {
    if (!user?.region) return;
    setLoadingIntel(true);
    const intel = await getRegionalIntelligence(user.region);
    setRegionIntel(intel);
    setLoadingIntel(false);
  };

  const stats = useMemo(() => ({
    points: user?.points || 0,
    level: user?.level || Math.floor((user?.points || 0) / 100) + 1,
    progress: (user?.points || 0) % 100,
    impact: assets.filter(a => a.authorId === user?.id).length,
    canonical: assets.filter(a => a.status === AssetStatus.CANONICAL).length,
    globalTotal: assets.length
  }), [assets, user]);

  return (
    <div className="space-y-10 animate-fadeIn pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Main Hub</h2>
            {isLiveSync ? (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full border border-emerald-200 text-[9px] font-black uppercase tracking-widest shadow-sm">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                API PRODUCTION LIVE
              </span>
            ) : (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-500 rounded-full border border-slate-200 text-[9px] font-black uppercase tracking-widest">
                Local Cache Mode
              </span>
            )}
          </div>
          <p className="text-slate-500 text-sm font-medium">Regional Operations: <span className="text-slate-900 font-bold">{user?.region}</span></p>
        </div>
        <div className="flex gap-2">
          {user?.badges.map(badge => (
            <span key={badge} className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-[9px] font-black text-slate-500 uppercase tracking-widest shadow-sm">
              {badge}
            </span>
          ))}
        </div>
      </header>

      {/* Career Progress / Gamification Section */}
      <section className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="relative shrink-0">
            <div className="w-32 h-32 rounded-[32px] bg-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-indigo-200">
               <span className="text-4xl font-black">{stats.level}</span>
            </div>
            <div className="absolute -bottom-3 -right-3 bg-white px-3 py-1 rounded-lg border border-slate-100 shadow-sm text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Lvl
            </div>
          </div>
          
          <div className="flex-1 space-y-6 w-full">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-2xl font-black text-slate-900 leading-none">Professional Standing</h3>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-2">Reputation points: {stats.points}</p>
              </div>
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                Next Level: {100 - stats.progress} pts remaining
              </p>
            </div>
            
            <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(79,70,229,0.4)]"
                style={{ width: `${stats.progress}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest">
              <span>Novice</span>
              <span>Expert</span>
              <span>Architect</span>
              <span>Network Legend</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Intelligence Points', value: stats.points, sub: `Level ${stats.level}`, color: 'text-indigo-600' },
          { label: 'Library Assets', value: stats.globalTotal, sub: 'Global Repository', color: 'text-slate-900' },
          { label: 'Personal Impact', value: stats.impact, sub: 'Knowledge Pieces', color: 'text-emerald-600' },
          { label: 'Firm Standards', value: stats.canonical, sub: 'Canonical Quality', color: 'text-amber-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{s.label}</p>
            <p className={`text-5xl font-black tracking-tighter ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Gemini Synthesis Section */}
          <div className="bg-slate-950 rounded-[40px] p-10 sm:p-14 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between min-h-[400px]">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-10">
                <span className="bg-indigo-600 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">Gemini Synthesis</span>
                <div className="h-px flex-1 bg-white/10"></div>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black mb-10 leading-[1.1]">
                Master the network with <span className="text-indigo-400 underline decoration-indigo-500/50 underline-offset-8">Applied Intelligence</span>.
              </h3>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] shadow-inner">
                 <p className="text-xl text-indigo-100 italic font-medium leading-relaxed">
                   "{aiRec}"
                 </p>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[140px] opacity-20 -mr-40 -mt-40"></div>
          </div>
        </div>

        {/* Global Leaderboard Snapshot */}
        <div className="lg:col-span-4 bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
             <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Global Top 5</h4>
             <button onClick={() => navigate('/leaderboard')} className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">View All</button>
          </div>
          <div className="flex-1 divide-y divide-slate-50">
            {users.sort((a,b) => b.points - a.points).slice(0, 5).map((u, i) => (
              <div key={u.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all cursor-default">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black text-slate-300 w-4">{i+1}</span>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 border border-slate-200">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{u.name}</p>
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{u.role.split('_')[0]}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-indigo-600">{u.points}</p>
                  <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">pts</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
