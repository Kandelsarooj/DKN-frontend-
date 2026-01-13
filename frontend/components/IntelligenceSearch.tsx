
import React, { useState } from 'react';
import { searchGlobalIntelligence } from '../geminiService';

const IntelligenceSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string, sources: any[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const res = await searchGlobalIntelligence(query);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn pb-24">
      <header>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Market Intelligence</h2>
        <p className="text-slate-500 text-sm font-medium mt-2">Grounded AI search for global industry trends and consulting landscape.</p>
      </header>

      <form onSubmit={handleSearch} className="relative">
        <input 
          type="text" 
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="e.g. Current trends in cloud fintech architecture 2024..."
          className="w-full px-10 py-6 bg-white border border-slate-200 rounded-[32px] shadow-xl focus:ring-4 focus:ring-indigo-500/10 outline-none text-lg font-medium transition-all"
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-3 top-3 bottom-3 px-8 bg-slate-900 text-white rounded-[24px] text-[11px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50"
        >
          {loading ? 'Synthesizing...' : 'Search Network'}
        </button>
      </form>

      {result && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-white p-12 rounded-[48px] border border-slate-100 shadow-sm leading-relaxed text-slate-700 text-lg whitespace-pre-wrap font-medium">
             {result.text}
          </div>

          {result.sources.length > 0 && (
            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Verified Sources</h4>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                 {result.sources.map((src, i) => (
                   <a key={i} href={src.uri} target="_blank" rel="noopener noreferrer" className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-all group">
                     <p className="text-sm font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600">{src.title}</p>
                     <p className="text-[10px] text-slate-400 mt-2 truncate">{src.uri}</p>
                   </a>
                 ))}
               </div>
            </div>
          )}
        </div>
      )}

      {!result && !loading && (
        <div className="py-32 text-center text-slate-200">
           <svg className="w-24 h-24 mx-auto mb-6 opacity-20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path></svg>
           <p className="text-[13px] font-black uppercase tracking-[0.4em]">Ready for Intelligence</p>
        </div>
      )}
    </div>
  );
};

export default IntelligenceSearch;
