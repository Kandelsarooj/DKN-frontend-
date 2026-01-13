
import React from 'react';
import { User, KnowledgeAsset, Project } from '../types';

interface ComplianceHubProps {
  user: User | null;
  assets: KnowledgeAsset[];
}

const ComplianceHub: React.FC<ComplianceHubProps> = ({ user, assets }) => {
  const complianceIssues = assets.filter(a => a.tags.includes('GDPR') || a.tags.includes('Legal'));

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Safety & Rules Hub</h2>
        <p className="text-slate-500 mt-1">Velion Dynamics Rules Monitoring Center</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Flags</p>
          <p className="text-3xl font-black text-rose-600 mt-1">{complianceIssues.length}</p>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">Needs safety check</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Privacy Posts</p>
          <p className="text-3xl font-black text-indigo-600 mt-1">12 Posts</p>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">Across all company regions</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Checks Done</p>
          <p className="text-3xl font-black text-emerald-600 mt-1">98%</p>
          <p className="text-[10px] text-slate-400 mt-2 font-medium">Monthly goal reached</p>
        </div>
      </div>

      <section className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 bg-slate-900 text-white flex justify-between items-center">
           <div>
              <h3 className="font-bold">Important Rules List</h3>
              <p className="text-xs text-slate-400">High-priority safety and rule checks</p>
           </div>
           <button className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">
              Start Full Company Check
           </button>
        </div>
        <div className="divide-y divide-slate-100">
           {complianceIssues.length > 0 ? complianceIssues.map(asset => (
             <div key={asset.id} className="p-8 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="space-y-1">
                   <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                      <h4 className="font-bold text-slate-900">{asset.title}</h4>
                   </div>
                   <p className="text-sm text-slate-500">Area: {asset.region} | Category: {asset.category}</p>
                </div>
                <button className="px-6 py-2 border-2 border-slate-900 text-slate-900 font-bold rounded-xl hover:bg-slate-900 hover:text-white transition-all text-xs">
                   Check Post
                </button>
             </div>
           )) : (
             <div className="p-20 text-center text-slate-400 italic">
                Everything looks safe! No new issues found.
             </div>
           )}
        </div>
      </section>
    </div>
  );
};

export default ComplianceHub;
