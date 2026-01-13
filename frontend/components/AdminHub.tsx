
import React, { useState } from 'react';
import { User, UserRole, GamificationConfig, KnowledgeAsset, AssetStatus } from '../types';

interface AdminHubProps {
  users: User[];
  assets: KnowledgeAsset[];
  currentUser: User | null;
  onAdjustPoints: (userId: string, points: number) => void;
  config: GamificationConfig;
  onUpdateConfig: (newConfig: GamificationConfig) => void;
  onUpdateUser: (updatedUser: User) => void;
  onDeleteUser: (userId: string) => void;
  onUpdateAssetStatus: (assetId: string, status: AssetStatus) => void;
}

const getRoleDisplay = (role?: UserRole) => {
  if (!role) return '';
  switch (role) {
    case UserRole.KNOWLEDGE_CHAMPION: return 'Manager';
    case UserRole.COMPLIANCE_OFFICER: return 'Auditor';
    case UserRole.CONSULTANT: return 'Consultant';
    case UserRole.SYSTEM_ADMIN: return 'System Admin';
    default: return (role as string).replace('_', ' ');
  }
};

const AdminHub: React.FC<AdminHubProps> = ({ 
  users, 
  assets,
  currentUser,
  onAdjustPoints, 
  config, 
  onUpdateConfig, 
  onUpdateUser, 
  onDeleteUser,
  onUpdateAssetStatus
}) => {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'members' | 'content'>('members');

  const handleConfigChange = (key: keyof GamificationConfig, value: string) => {
    const numValue = parseInt(value, 10) || 0;
    onUpdateConfig({ ...config, [key]: numValue });
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      onUpdateUser(editingUser);
      setEditingUser(null);
    }
  };

  const confirmDelete = (userId: string, name: string) => {
    if (userId === currentUser?.id) {
      alert("Self-deletion is prohibited for safety. Please contact another administrator.");
      return;
    }
    if (window.confirm(`PERMANENT ACTION: Remove ${name} from the Velion Dynamics network? This will revoke all access immediately.`)) {
      onDeleteUser(userId);
    }
  };

  const inputClasses = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-sm";

  return (
    <div className="space-y-10 animate-fadeIn pb-24 relative">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-10">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Governance Desk</h2>
          <p className="text-slate-500 text-sm font-medium mt-2">Oversee firm-wide human capital and knowledge standards.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl shadow-inner">
          <button 
            onClick={() => setActiveTab('members')} 
            className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'members' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Member Directory
          </button>
          <button 
            onClick={() => setActiveTab('content')} 
            className={`px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${activeTab === 'content' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Knowledge Standards
          </button>
        </div>
      </header>

      {activeTab === 'members' ? (
        <section className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-10 py-8 bg-slate-950 text-white flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">Network Members</h3>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Authorized Access: {users.length} Personnel</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name & Identification</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Assignment</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Standing</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/30 transition-all group">
                    <td className="px-10 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-[18px] bg-slate-100 flex items-center justify-center text-sm font-black text-slate-400 border border-slate-200 shadow-sm transition-all group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 uppercase">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{u.name} {u.id === currentUser?.id && "(Current Session)"}</p>
                          <p className="text-[11px] text-slate-400 font-medium">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                       <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{getRoleDisplay(u.role)}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-1">{u.region} HUB</p>
                    </td>
                    <td className="px-10 py-6">
                       <p className="text-sm font-black text-slate-900">{u.points} <span className="text-[9px] text-slate-400 uppercase font-black">pts</span></p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Level {u.level}</p>
                    </td>
                    <td className="px-10 py-6 text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setEditingUser(u)} 
                          className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                        >
                          Modify
                        </button>
                        <button 
                          onClick={() => confirmDelete(u.id, u.name)} 
                          className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                        >
                          Revoke
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden animate-fadeIn">
          <div className="px-10 py-8 bg-slate-950 text-white">
            <h3 className="text-xl font-bold">Standard Integrity</h3>
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Verified Assets: {assets.length} Documents</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Knowledge Asset</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Governance Status</th>
                  <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {assets.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/30 transition-all group">
                    <td className="px-10 py-6">
                      <p className="text-sm font-bold text-slate-900 line-clamp-1">{a.title}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{a.category} • {a.region}</p>
                    </td>
                    <td className="px-10 py-6">
                      <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-[0.1em] ${a.status === AssetStatus.CANONICAL ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="px-10 py-6 text-right">
                      <div className="flex justify-end gap-3">
                        {a.status !== AssetStatus.CANONICAL ? (
                          <button 
                            onClick={() => onUpdateAssetStatus(a.id, AssetStatus.CANONICAL)} 
                            className="px-6 py-2.5 bg-white border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-xl transition-all font-black text-[9px] uppercase tracking-widest shadow-sm"
                          >
                            Designate Canonical
                          </button>
                        ) : (
                          <button 
                            onClick={() => onUpdateAssetStatus(a.id, AssetStatus.APPROVED)} 
                            className="px-6 py-2.5 bg-slate-100 border-2 border-slate-200 text-slate-600 hover:bg-slate-200 rounded-xl transition-all font-black text-[9px] uppercase tracking-widest shadow-sm"
                          >
                            Downgrade Standard
                          </button>
                        )}
                        <button 
                          onClick={() => onUpdateAssetStatus(a.id, AssetStatus.REJECTED)} 
                          className="px-6 py-2.5 bg-rose-50 border-2 border-rose-100 text-rose-600 hover:bg-rose-600 hover:text-white rounded-xl transition-all font-black text-[9px] uppercase tracking-widest shadow-sm"
                        >
                          De-list
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Reward Rules Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-indigo-900 p-12 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-black text-2xl mb-8 tracking-tight">Gamification Algorithm</h4>
            <div className="space-y-5">
              {[
                { label: 'Canonical Achievement (Award to Author)', key: 'canonicalPoints' as const },
                { label: 'Initial Knowledge Publication', key: 'uploadPoints' as const },
                { label: 'Network Governance Contribution', key: 'reviewPoints' as const },
              ].map(item => (
                <div key={item.key} className="flex justify-between items-center p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px]">
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">{item.label}</span>
                  <input 
                    type="number" 
                    value={config[item.key]}
                    onChange={(e) => handleConfigChange(item.key, e.target.value)}
                    className="w-20 bg-white/10 border-none rounded-xl px-3 py-2 text-sm font-black text-white text-center focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20"></div>
        </div>
        
        <div className="bg-white p-12 rounded-[40px] border border-slate-100 flex flex-col justify-center text-center shadow-sm">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8">Platform Statistics</p>
          <div className="grid grid-cols-2 gap-8">
            <div className="p-10 bg-slate-50 rounded-[32px] border border-slate-100">
              <p className="text-5xl font-black text-slate-950 tracking-tighter">{users.length}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3">Active Members</p>
            </div>
            <div className="p-10 bg-slate-50 rounded-[32px] border border-slate-100">
              <p className="text-5xl font-black text-indigo-600 tracking-tighter">{assets.filter(a => a.status === AssetStatus.CANONICAL).length}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3">Canonical Assets</p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-xl p-6 animate-fadeIn">
          <div className="bg-white w-full max-w-xl rounded-[48px] shadow-2xl overflow-hidden animate-scaleIn">
            <div className="px-12 py-10 bg-slate-950 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black tracking-tight">Credential Update</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Professional Identity Governance</p>
              </div>
              <button onClick={() => setEditingUser(null)} className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="p-12 space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Full Legal Name</label>
                <input type="text" value={editingUser.name} onChange={e => setEditingUser({...editingUser, name: e.target.value})} className={inputClasses}/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Enterprise Email</label>
                <input type="email" value={editingUser.email} onChange={e => setEditingUser({...editingUser, email: e.target.value})} className={inputClasses}/>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Governance Role</label>
                  <select value={editingUser.role} onChange={e => setEditingUser({...editingUser, role: e.target.value as UserRole})} className={inputClasses}>
                    <option value={UserRole.CONSULTANT}>Consultant</option>
                    <option value={UserRole.KNOWLEDGE_CHAMPION}>Manager</option>
                    <option value={UserRole.COMPLIANCE_OFFICER}>Auditor</option>
                    <option value={UserRole.SYSTEM_ADMIN}>System Admin</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Operational Region</label>
                  <select value={editingUser.region} onChange={e => setEditingUser({...editingUser, region: e.target.value})} className={inputClasses}>
                    <option value="EMEA">EMEA</option>
                    <option value="AMER">AMER</option>
                    <option value="APAC">APAC</option>
                  </select>
                </div>
              </div>
              <div className="pt-8 flex gap-4">
                <button type="button" onClick={() => setEditingUser(null)} className="flex-1 py-5 bg-slate-100 text-slate-500 font-black text-[11px] uppercase tracking-widest rounded-[24px] hover:bg-slate-200 transition-all">Discard Changes</button>
                <button type="submit" className="flex-1 py-5 bg-indigo-600 text-white font-black text-[11px] uppercase tracking-widest rounded-[24px] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">Synchronize Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHub;
