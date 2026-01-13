
import React, { useState } from 'react';
import { KnowledgeAsset, User, AssetStatus, Project, UserRole } from '../types';
import { evaluateAssetQuality } from '../geminiService';

interface ReviewQueueProps {
  user: User | null;
  pendingAssets: KnowledgeAsset[];
  projects: Project[];
  users: User[];
  onReview: (assetId: string, status: AssetStatus, feedback: string) => void;
}

const ReviewQueue: React.FC<ReviewQueueProps> = ({ user, pendingAssets, projects, users, onReview }) => {
  const [selectedAsset, setSelectedAsset] = useState<KnowledgeAsset | null>(null);
  const [feedback, setFeedback] = useState('');
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAiAudit = async () => {
    if (!selectedAsset) return;
    setLoadingAi(true);
    const res = await evaluateAssetQuality(selectedAsset.title, selectedAsset.content);
    setAiResult(res);
    setLoadingAi(false);
  };

  return (
    <div className="flex h-[calc(100vh-160px)] gap-8">
      {/* Sidebar List */}
      <div className="w-80 flex flex-col space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Governance Queue</h2>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {pendingAssets.map(asset => (
            <button key={asset.id} onClick={() => { setSelectedAsset(asset); setAiResult(null); }} className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedAsset?.id === asset.id ? 'border-indigo-600 bg-indigo-50 shadow-md ring-2 ring-indigo-100' : 'bg-white border-slate-200 hover:border-indigo-300'}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{asset.category}</span>
                <span className="text-[9px] font-bold text-indigo-600">{asset.region}</span>
              </div>
              <p className="font-bold text-slate-800 text-sm line-clamp-2">{asset.title}</p>
            </button>
          ))}
          {pendingAssets.length === 0 && <p className="text-slate-400 text-center py-10 italic">No items pending review.</p>}
        </div>
      </div>

      {/* Audit Workspace */}
      <div className="flex-1 bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {selectedAsset ? (
          <>
            <div className="px-10 py-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{selectedAsset.title}</h3>
                <p className="text-xs text-slate-400 mt-1">Author: {users.find(u => u.id === selectedAsset.authorId)?.name} &bull; Project: {projects.find(p => p.id === selectedAsset.projectId)?.code}</p>
              </div>
              <div className="flex space-x-2">
                <button onClick={handleAiAudit} disabled={loadingAi} className="px-4 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50">
                  {loadingAi ? 'AI Auditing...' : 'Run AI Quality Check'}
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-8">
              {aiResult && (
                <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl">
                  <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-2 flex items-center">
                    <span className="mr-2">💡</span> AI Intelligence Report
                  </h4>
                  <p className="text-indigo-900 text-sm leading-relaxed italic">{aiResult}</p>
                </div>
              )}
              
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Asset Content</h4>
                <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 text-slate-700 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                  {selectedAsset.content}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Auditor Feedback</h4>
                <textarea value={feedback} onChange={e => setFeedback(e.target.value)} className="w-full p-6 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none h-32 resize-none text-sm" placeholder="Provide constructive feedback for the contributor..." />
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
              <button onClick={() => onReview(selectedAsset.id, AssetStatus.REJECTED, feedback)} className="px-6 py-3 border border-rose-200 text-rose-600 font-bold rounded-xl hover:bg-rose-50 transition-all">Reject / Revision</button>
              <div className="flex space-x-4">
                <button onClick={() => onReview(selectedAsset.id, AssetStatus.APPROVED, feedback)} className="px-8 py-3 bg-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-300 transition-all">Approve Standard</button>
                {user?.role === UserRole.KNOWLEDGE_CHAMPION && (
                  <button onClick={() => onReview(selectedAsset.id, AssetStatus.CANONICAL, feedback)} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">Designate Canonical (+50pts)</button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-300">
            <svg className="w-20 h-20 mb-4 opacity-10" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>
            <p className="font-medium">Governance Audit Desk</p>
            <p className="text-xs mt-1">Select an item to begin validation</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewQueue;
