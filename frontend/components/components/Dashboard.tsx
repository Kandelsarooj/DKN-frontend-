
import React, { useMemo, useEffect, useState } from 'react';
import { KnowledgeAsset, User, AssetStatus, Project, UserRole } from '../types';
import { getRecommendations } from '../geminiService';

interface DashboardProps {
  user: User | null;
  assets: KnowledgeAsset[];
  projects: Project[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, assets, projects }) => {
  const [aiRec, setAiRec] = useState<string>("Loading recommendations...");

  useEffect(() => {
    if (user && assets.length > 0) {
      getRecommendations(['Cloud', 'AI', 'Digital Transformation'], assets.slice(0, 10))
        .then(setAiRec);
    }
  }, [user, assets]);

  const stats = useMemo(() => ({
    total: assets.length,
    pending: assets.filter(a => a.status === AssetStatus.PENDING).length,
    canonical: assets.filter(a => a.status === AssetStatus.CANONICAL).length,
    points: user?.points || 0
  }), [assets, user]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-slate-500 mt-1">Velion Dynamics Global Network | Region: {user?.region}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-2">
            {user?.badges.map(b => (
              <span key={b} className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                {b}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Network Points', value: stats.points, color: 'text-indigo-600', sub: 'Ranking: Top 15%' },
          { label: 'Canonical Assets', value: stats.canonical, color: 'text-emerald-600', sub: 'Global Standards' },
          { label: 'Pending Review', value: stats.pending, color: 'text-amber-600', sub: 'Action Required' },
          { label: 'Knowledge Base', value: stats.total, color: 'text-slate-600', sub: 'Total Contributions' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className={`text-4xl font-black mt-1 ${stat.color}`}>{stat.value}</p>
            <p className="text-[10px] text-slate-400 mt-2 font-medium">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Insight Card */}
        <section className="lg:col-span-2 bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <span className="bg-indigo-500 p-1 rounded mr-2">✨</span>
              AI Knowledge Concierge
            </h3>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
              <p className="text-indigo-100 leading-relaxed text-sm italic">
                "{aiRec}"
              </p>
            </div>
            <button className="mt-6 text-xs font-bold uppercase tracking-widest bg-white text-indigo-900 px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors">
              Refresh Intelligence
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20"></div>
        </section>

        {/* Gamification Leaderboard */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-900">Expert Leaderboard</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {[{ n: 'Sarah Champion', p: 1250, r: 'Champion' }, { n: 'Alex Consultant', p: 890, r: 'Senior' }, { n: 'Mark Officer', p: 420, r: 'Auditor' }].map((person, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-bold text-slate-300 w-4">{i + 1}</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{person.n}</p>
                    <p className="text-[10px] text-slate-400 uppercase">{person.r}</p>
                  </div>
                </div>
                <span className="text-sm font-black text-indigo-600">{person.p} pts</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Assets with status flags */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">Global Feed</h3>
            <button className="text-xs font-bold text-indigo-600 hover:underline">Full Catalog</button>
          </div>
          <div className="divide-y divide-slate-100">
            {assets.slice(0, 4).map(asset => (
              <div key={asset.id} className="px-6 py-4 group hover:bg-indigo-50/30 transition-colors cursor-pointer">
                <div className="flex justify-between items-start">
                  <div className="max-w-[80%]">
                    <div className="flex items-center space-x-2 mb-1">
                      {asset.status === AssetStatus.CANONICAL && <span className="text-[8px] bg-amber-400 text-amber-900 font-black px-1.5 rounded uppercase">Canonical</span>}
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{asset.category}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{asset.title}</h4>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">{new Date(asset.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Project Health */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h3 className="font-bold text-slate-900 mb-6">Regional Project Distribution</h3>
          <div className="space-y-6">
            {projects.map(p => (
              <div key={p.id}>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-600">{p.name} ({p.code})</span>
                  <span className="text-slate-400">{p.region}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full bg-indigo-500`} style={{ width: `${Math.floor(Math.random() * 60) + 20}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
