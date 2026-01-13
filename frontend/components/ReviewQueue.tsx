
import React, { useState } from 'react';
import { KnowledgeAsset, AssetStatus, User } from '../types';
import { auditAssetQuality } from '../geminiService';

interface ReviewQueueProps {
  user: User | null;
  pendingAssets: KnowledgeAsset[];
  users: User[];
  onReview: (assetId: string, status: AssetStatus, feedback: string) => void;
}

const ReviewQueue: React.FC<ReviewQueueProps> = ({ user, pendingAssets, users, onReview }) => {
  const [selectedAsset, setSelectedAsset] = useState<KnowledgeAsset | null>(null);
  const [feedback, setFeedback] = useState('');
  const [aiAudit, setAiAudit] = useState<string | null>(null);
  const [loadingAudit, setLoadingAudit] = useState(false);

  const handleAudit = async () => {
    if (!selectedAsset) return;
    setLoadingAudit(true);
    const result = await auditAssetQuality(selectedAsset.title, selectedAsset.content);
    setAiAudit(result);
    setLoadingAudit(false);
  };

  return (
    <div className="flex flex-col lg:flex-row h-auto lg:h-[calc(100vh-180px)] gap-10 animate-fadeIn">
      {/* List Sidebar */}
      <div className="w-full lg:w-96 flex flex-col gap-8 shrink-0">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Audit Center</h2>
          <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest mt-2">{pendingAssets.length} Intelligence Submissions Pending</p>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4 pr-3 custom-scrollbar">
          {pendingAssets.map(asset => (
            <button 
              key={asset.id} 
              onClick={() => { setSelectedAsset(asset); setAiAudit(null); }}
              className={`w-full text-left p-8 rounded-[32px] border transition-all ${selectedAsset?.id === asset.id ? 'bg-slate-950 border-slate-950 shadow-2xl scale-[1.02]' : 'bg-white border-slate-100 hover:border-indigo-200 shadow-sm'}`}
            >
              <div className="flex justify-between mb-4">
                <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg ${selectedAsset?.id === asset.id ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                  {asset.category}
                </span>
              </div>
              <p className={`font-black text-lg leading-tight ${selectedAsset?.id === asset.id ? 'text-white' : 'text-slate-800'}`}>{asset.title}</p>
              <p className={`text-[10px] font-bold uppercase mt-3 tracking-widest ${selectedAsset?.id === asset.id ? 'text-slate-400' : 'text-slate-400'}`}>
                {users.find(u => u.id === asset.authorId)?.name.split(' ')[0]} • {asset.region}
              </p>
            </button>
          ))}
          {pendingAssets.length === 0 && (
            <div className="py-24 text-center opacity-30">
               <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                 <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
               </div>
               <p className="text-[11px] font-black uppercase tracking-widest">Compliance Clear</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Review Workspace */}
      <div className="flex-1 bg-white rounded-[48px] shadow-sm border border-slate-100 flex flex-col overflow-hidden min-h-[700px]">
        {selectedAsset ? (
          <>
            <div className="px-12 py-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
               <div>
                 <h3 className="text-2xl font-black text-slate-900 leading-tight">{selectedAsset.title}</h3>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">
                   Validation Phase • Global Governance Protocols
                 </p>
               </div>
               <button 
                 onClick={handleAudit} 
                 disabled={loadingAudit}
                 className="px-8 py-4 bg-slate-950 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all disabled:opacity-50 flex items-center gap-3"
               >
                 {loadingAudit ? 'Running AI Audit...' : 'Start Gemini Audit'}
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar">
              {aiAudit && (
                <div className="bg-indigo-950 p-10 rounded-[40px] text-indigo-50 shadow-2xl relative overflow-hidden">
                  <div className="relative z-10">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-6">Automated Compliance & Quality Report</p>
                    <div className="text-base font-medium leading-relaxed whitespace-pre-wrap">{aiAudit}</div>
                  </div>
                  <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20"></div>
                </div>
              )}

              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Content Analysis</label>
                 <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100 font-mono text-base text-slate-700 leading-relaxed shadow-inner whitespace-pre-wrap">
                   {selectedAsset.content}
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Human Verification Feedback</label>
                 <textarea 
                   className="w-full p-10 bg-white border border-slate-200 rounded-[40px] outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all text-base font-medium min-h-[220px] shadow-sm"
                   placeholder="Enter governance notes, required revisions, or praise..."
                   value={feedback}
                   onChange={e => setFeedback(e.target.value)}
                 />
              </div>
            </div>

            <div className="p-10 px-12 border-t border-slate-50 flex flex-wrap gap-4 justify-between bg-slate-50/30">
               <button 
                 onClick={() => onReview(selectedAsset.id, AssetStatus.REJECTED, feedback)}
                 className="px-8 py-4 border-2 border-rose-200 text-rose-600 text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-rose-50 transition-all"
               >
                 Reject / Revision
               </button>
               <div className="flex gap-4">
                 <button 
                   onClick={() => onReview(selectedAsset.id, AssetStatus.APPROVED, feedback)}
                   className="px-10 py-4 bg-white border-2 border-slate-200 text-slate-900 text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-50 shadow-sm transition-all"
                 >
                   Standard Approval
                 </button>
                 <button 
                   onClick={() => onReview(selectedAsset.id, AssetStatus.CANONICAL, feedback)}
                   className="px-10 py-4 bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl shadow-2xl shadow-indigo-900/20 hover:bg-indigo-700 hover:scale-105 transition-all"
                 >
                   Designate Canonical (+50pts)
                 </button>
               </div>
            </div>
          </>
        ) : (
          <div className="m-auto text-center p-20 opacity-20">
             <div className="w-24 h-24 bg-slate-100 rounded-[32px] flex items-center justify-center mx-auto mb-8">
                <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
             </div>
             <p className="text-[12px] font-black text-slate-900 uppercase tracking-[0.4em]">Audit Workspace</p>
             <p className="text-sm text-slate-400 mt-3 max-w-xs mx-auto">Select an intelligence submission from the left queue to begin validation.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewQueue;
