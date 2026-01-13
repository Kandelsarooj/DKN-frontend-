
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import KnowledgeGrid from './components/KnowledgeGrid';
import AssetUpload from './components/AssetUpload';
import ReviewQueue from './components/ReviewQueue';
import Leaderboard from './components/Leaderboard';
import AuthPage from './components/AuthPage';
import IntelligenceSearch from './components/IntelligenceSearch';
import AdminHub from './components/AdminHub';
import { AppState, User, UserRole, KnowledgeAsset, AssetStatus } from './types';
import { INITIAL_ASSETS, INITIAL_PROJECTS, MOCK_USERS } from './backend-logic';
import { apiService } from './api';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const sUsers = localStorage.getItem('v_users');
    const sAssets = localStorage.getItem('v_assets');
    const sUser = localStorage.getItem('v_curr');
    return {
      currentUser: sUser ? JSON.parse(sUser) : null,
      assets: sAssets ? JSON.parse(sAssets) : INITIAL_ASSETS,
      projects: INITIAL_PROJECTS,
      users: sUsers ? JSON.parse(sUsers) : MOCK_USERS,
      gamificationConfig: {
        uploadPoints: 15,
        reviewPoints: 10,
        approvalPoints: 20,
        canonicalPoints: 50
      }
    };
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!state.currentUser);
  const [isLiveSync, setIsLiveSync] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const syncData = async () => {
        try {
          const assets = await apiService.fetchAssets();
          if (assets && assets.length >= 0) {
            setState(prev => ({ ...prev, assets }));
            setIsLiveSync(true);
          }
        } catch (e) {
          setIsLiveSync(false);
        }
      };
      syncData();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('v_users', JSON.stringify(state.users));
    localStorage.setItem('v_assets', JSON.stringify(state.assets));
    if (state.currentUser) localStorage.setItem('v_curr', JSON.stringify(state.currentUser));
  }, [state.users, state.assets, state.currentUser]);

  const handleUpdateUser = (updatedUser: User) => {
    setState(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === updatedUser.id ? updatedUser : u),
      currentUser: prev.currentUser?.id === updatedUser.id ? updatedUser : prev.currentUser
    }));
  };

  const handleDeleteUser = (userId: string) => {
    setState(prev => ({
      ...prev,
      users: prev.users.filter(u => u.id !== userId)
    }));
  };

  const handleUpdateAssetStatus = (assetId: string, status: AssetStatus) => {
    setState(prev => ({
      ...prev,
      assets: prev.assets.map(a => a.id === assetId ? { ...a, status, updatedAt: new Date().toISOString() } : a)
    }));
  };

  if (!isAuthenticated) {
    return <AuthPage existingUsers={state.users} onLogin={(u) => { setState(p => ({...p, currentUser: u})); setIsAuthenticated(true); }} onRegister={(u) => setState(p => ({...p, users: [...p.users, u]}))} />;
  }

  return (
    <Router>
      <Layout user={state.currentUser} onLogout={() => setIsAuthenticated(false)} isLiveSync={isLiveSync}>
        <Routes>
          <Route path="/" element={<Dashboard user={state.currentUser} assets={state.assets} users={state.users} isLiveSync={isLiveSync} />} />
          <Route path="/grid" element={<KnowledgeGrid assets={state.assets} users={state.users} onComment={() => {}} />} />
          <Route path="/search" element={<IntelligenceSearch />} />
          <Route path="/leaderboard" element={<Leaderboard users={state.users} currentUser={state.currentUser} />} />
          <Route path="/upload" element={<AssetUpload user={state.currentUser} projects={state.projects} onUpload={(a) => setState(p => ({...p, assets: [a, ...p.assets]}))} />} />
          <Route path="/review" element={state.currentUser?.role !== UserRole.CONSULTANT ? <ReviewQueue user={state.currentUser} pendingAssets={state.assets.filter(a => a.status === AssetStatus.PENDING)} users={state.users} onReview={(id, s) => handleUpdateAssetStatus(id, s)} /> : <Navigate to="/" />} />
          <Route path="/admin" element={state.currentUser?.role === UserRole.SYSTEM_ADMIN ? (
            <AdminHub 
              users={state.users} 
              assets={state.assets} 
              currentUser={state.currentUser}
              onAdjustPoints={() => {}}
              config={state.gamificationConfig}
              onUpdateConfig={(c) => setState(p => ({...p, gamificationConfig: c}))}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
              onUpdateAssetStatus={handleUpdateAssetStatus}
            />
          ) : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
