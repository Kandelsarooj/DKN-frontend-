
import React, { useState, useMemo } from 'react';
import { KnowledgeAsset, Project, AssetStatus, User } from '../types';

interface KnowledgeGridProps {
  assets: KnowledgeAsset[];
  projects: Project[];
  users: User[];
}

const KnowledgeGrid: React.FC<KnowledgeGridProps> = ({ assets, projects, users }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchesSearch = asset.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          asset.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = categoryFilter === 'All' || asset.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [assets, searchTerm, categoryFilter]);

  const categories = ['All', ...Array.from(new Set(assets.map(a => a.category)))];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Knowledge Repository</h2>
          <p className="text-slate-500 text-sm">Search across firm-wide intelligence and project history.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <input 
            type="text"
            placeholder="Search patterns, tags, titles..."
            className="px-4 py-2 border border-slate-300 rounded-lg w-full md:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <select 
            className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAssets.length > 0 ? filteredAssets.map(asset => (
          <div key={asset.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                  {asset.category}
                </span>
                <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                  asset.status === AssetStatus.APPROVED ? 'border-emerald-200 text-emerald-600 bg-emerald-50' : 
                  asset.status === AssetStatus.PENDING ? 'border-amber-200 text-amber-600 bg-amber-50' : 'border-slate-200 text-slate-500 bg-slate-50'
                }`}>
                  {asset.status}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 line-clamp-2 min-h-[3.5rem]">{asset.title}</h3>
              <p className="text-slate-600 text-sm mt-2 line-clamp-3 h-[4.5rem]">{asset.content}</p>
              
              <div className="mt-6 flex flex-wrap gap-1">
                {asset.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-full">#{tag}</span>
                ))}
              </div>
            </div>
            
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center text-[10px] text-white">
                  {users.find(u => u.id === asset.authorId)?.name.charAt(0)}
                </div>
                <span>{users.find(u => u.id === asset.authorId)?.name}</span>
              </div>
              <span>{new Date(asset.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center text-slate-400">
            <p className="text-xl">No assets found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeGrid;
