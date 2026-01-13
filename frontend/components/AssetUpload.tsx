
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
    category: 'How-To Guide',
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
      alert('Thanks! Your post has been sent for a quick review.');
    }, 1000);
  };

  const inputClasses = "w-full px-5 py-3.5 sm:py-4 bg-white border border-slate-200 text-slate-900 rounded-xl sm:rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium placeholder:text-slate-400 text-sm sm:text-base";

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden animate-fadeIn mb-12">
      <div className="px-6 sm:px-10 py-6 sm:py-8 bg-slate-900 text-white">
        <h2 className="text-xl sm:text-2xl font-bold">Post New Content</h2>
        <p className="text-indigo-300 text-[10px] sm:text-sm mt-1">Share what you know with the rest of the team.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6 sm:space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Title</label>
            <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className={inputClasses} placeholder="e.g. Tips for Cloud Security" />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
            <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className={inputClasses}>
              <option>How-To Guide</option>
              <option>Project Summary</option>
              <option>New Idea</option>
              <option>Safety Checklist</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Detailed Content</label>
          <textarea required rows={6} value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className={`${inputClasses} font-mono text-xs sm:text-sm leading-relaxed min-h-[180px] sm:min-h-[220px]`} placeholder="Describe your findings or steps clearly..." />
        </div>

        <div className="flex flex-col sm:flex-row justify-end pt-6 border-t border-slate-50 gap-4">
          <button type="submit" disabled={isSubmitting} className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl active:scale-95 transition-all disabled:opacity-50">
            {isSubmitting ? 'Posting...' : 'Share Now'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AssetUpload;
