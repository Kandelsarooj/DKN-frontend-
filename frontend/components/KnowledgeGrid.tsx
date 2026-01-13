
import React, { useState, useMemo } from 'react';
import { KnowledgeAsset, AssetStatus, User } from '../types';
import { summarizeAsset, generateSpeech } from '../geminiService';

interface KnowledgeGridProps {
  assets: KnowledgeAsset[];
  users: User[];
  onComment: (assetId: string, text: string) => void;
}

const KnowledgeGrid: React.FC<KnowledgeGridProps> = ({ assets, users, onComment }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingAsset, setViewingAsset] = useState<KnowledgeAsset | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredAssets = useMemo(() => {
    return assets.filter(a => 
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      a.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [assets, searchTerm]);

  const handleAiSummary = async (content: string) => {
    setLoadingSummary(true);
    const summary = await summarizeAsset(content);
    setAiSummary(summary);
    setLoadingSummary(false);
  };

  const handlePlayTTS = async () => {
    if (!aiSummary) return;
    setIsPlaying(true);
    const audioData = await generateSpeech(aiSummary);
    if (audioData) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      const binary = atob(audioData);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) { bytes[i] = binary.charCodeAt(i); }
      
      const dataInt16 = new Int16Array(bytes.buffer);
      const buffer = audioContext.createBuffer(1, dataInt16.length, 24000);
      const channelData = buffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) { channelData[i] = dataInt16[i] / 32768.0; }

      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.onended = () => setIsPlaying(false);
      source.start();
    } else {
      setIsPlaying(false);
    }
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-10">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Intelligence Library</h2>
          <p className="text-slate-500 text-sm font-medium">Browse verified technical patterns and firm-wide knowledge assets.</p>
        </div>
        <div className="w-full md:w-96">
          <input 
            type="text" 
            placeholder="Search by title, tag, or topic..." 
            className="w-full px-8 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-sm"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAssets.map(asset => (
          <div 
            key={asset.id} 
            onClick={() => { setViewingAsset(asset); setAiSummary(null); }}
            className="bg-white border border-slate-100 rounded-[32px] overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all group cursor-pointer flex flex-col h-[380px]"
          >
            <div className="p-10 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <span className="bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-xl">
                  {asset.category}
                </span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${asset.status === AssetStatus.CANONICAL ? 'text-amber-500' : 'text-slate-300'}`}>
                  {asset.status}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-indigo-600 leading-tight line-clamp-2">{asset.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed font-medium mb-6">{asset.content}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {asset.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[9px] font-black text-slate-400 uppercase tracking-[0.1em]">#{tag}</span>
                ))}
              </div>
            </div>
            <div className="px-10 py-5 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white shadow-md">
                   {users.find(u => u.id === asset.authorId)?.name.charAt(0)}
                 </div>
                 <span className="text-[11px] font-black text-slate-900 uppercase tracking-widest">
                   {users.find(u => u.id === asset.authorId)?.name.split(' ')[0]}
                 </span>
               </div>
               <span className="text-[10px] font-bold text-slate-400">{new Date(asset.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {viewingAsset && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
          <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-[48px] shadow-2xl overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto p-10 sm:p-16">
               <div className="flex justify-between items-center mb-12">
                 <button onClick={() => setViewingAsset(null)} className="p-4 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-all active:scale-95">
                   <svg className="w-6 h-6 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path></svg>
                 </button>
                 <div className="flex gap-4">
                   {aiSummary && (
                     <button 
                       onClick={handlePlayTTS}
                       disabled={isPlaying}
                       className="px-6 py-4 bg-emerald-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-emerald-200 transition-all active:scale-95"
                     >
                       <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11 5a1 1 0 011 1v12a1 1 0 01-1.447.894l-5-2.5a1 1 0 01-.553-.894V6a1 1 0 011.447-.894l5 2.5z"></path></svg>
                       {isPlaying ? 'Speaking...' : 'Listen to Brief'}
                     </button>
                   )}
                   <button 
                     onClick={() => handleAiSummary(viewingAsset.content)}
                     disabled={loadingSummary}
                     className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 transition-all"
                   >
                     {loadingSummary ? 'Generating Synthesis...' : 'Gemini Deep Dive'}
                   </button>
                 </div>
               </div>

               <div className="space-y-12">
                 <header>
                   <div className="flex items-center gap-4 mb-6">
                     <span className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest">
                       {viewingAsset.category}
                     </span>
                     <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{viewingAsset.region} Operations</span>
                   </div>
                   <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">{viewingAsset.title}</h2>
                   <div className="flex items-center gap-10 mt-10 pt-10 border-t border-slate-100">
                     <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Expert Contributor</p>
                       <p className="text-lg font-bold text-slate-900">{users.find(u => u.id === viewingAsset.authorId)?.name}</p>
                     </div>
                     <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Publish Date</p>
                       <p className="text-lg font-bold text-slate-900">{new Date(viewingAsset.createdAt).toLocaleDateString()}</p>
                     </div>
                   </div>
                 </header>

                 {aiSummary && (
                   <div className="bg-indigo-950 p-10 rounded-[32px] shadow-2xl relative overflow-hidden">
                      <div className="relative z-10">
                        <div className="flex justify-between items-center mb-4">
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Gemini Strategic Synthesis</p>
                        </div>
                        <p className="text-xl text-indigo-50 font-medium leading-relaxed italic">"{aiSummary}"</p>
                      </div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[80px] opacity-10"></div>
                   </div>
                 )}

                 <article className="bg-slate-50 p-10 sm:p-14 rounded-[40px] font-mono text-base sm:text-lg text-slate-800 leading-relaxed whitespace-pre-wrap border border-slate-100 shadow-inner">
                   {viewingAsset.content}
                 </article>
               </div>
            </div>
            <div className="p-10 border-t border-slate-50 flex justify-end bg-slate-50/30">
               <button onClick={() => setViewingAsset(null)} className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl shadow-slate-900/10">Close Document</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeGrid;
