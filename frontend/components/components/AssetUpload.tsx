
import React, { useState } from 'react';
import { User, Project, AssetStatus, KnowledgeAsset } from '../types';

interface AssetUploadProps {
  user: User | null;
  projects: Project[];
  onUpload: (asset: KnowledgeAsset) => void;
}

const AssetUpload: React.FC<AssetUploadProps> = ({ user, projects, onUpload }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Technical Pattern',
    industry: 'Financial Services',
    region: user?.region || 'EMEA',
    projectId: projects[0]?.id || '',
    content: '',
    tags: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newAsset: KnowledgeAsset = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        category: formData.category,
        industry: formData.industry,
        region: formData.region,
        content: formData.content,
        authorId: user.id,
        projectId: formData.projectId,
        status: AssetStatus.PENDING,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: formData.tags.split(',').map(t => t.trim()),
        views: 0
      };
      onUpload(newAsset);
      setIsSubmitting(false);
      setFormData({ ...formData, title: '', content: '', tags: '' });
      alert('Asset submitted. Compliance and Knowledge Champions have been notified.');
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="px-10 py-8 bg-slate-900 text-white">
        <h2 className="text-2xl font-bold">New Knowledge Contribution</h2>
        <p className="text-indigo-300 text-sm mt-1">Populate Velion Dynamics' shared intelligence base.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Asset Title</label>
            <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium" placeholder="Ex: Cloud Native Security Framework" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
            <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium">
              <option>Technical Pattern</option>
              <option>Project Retrospective</option>
              <option>Commercial Proposal</option>
              <option>Compliance Checklist</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Industry</label>
            <select value={formData.industry} onChange={e => setFormData({...formData, industry: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              <option>Financial Services</option>
              <option>Public Sector</option>
              <option>Healthcare</option>
              <option>Logistics</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Region</label>
            <select value={formData.region} onChange={e => setFormData({...formData, region: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              <option>EMEA</option>
              <option>AMER</option>
              <option>APAC</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Project Reference</label>
            <select value={formData.projectId} onChange={e => setFormData({...formData, projectId: e.target.value})} className="w-full px-5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              {projects.map(p => <option key={p.id} value={p.id}>{p.code}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Knowledge Content</label>
          <textarea required rows={8} value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full px-5 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono text-sm" placeholder="Paste report summaries, architectural decisions, or methodology steps..." />
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
          <div className="text-xs text-slate-400 italic">
            Submission grants standard usage rights to Velion Dynamics.
          </div>
          <button type="submit" disabled={isSubmitting} className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:opacity-50">
            {isSubmitting ? 'Processing Audit...' : 'Submit Knowledge Asset (+10pts)'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AssetUpload;
