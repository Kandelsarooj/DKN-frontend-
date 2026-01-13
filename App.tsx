
import React, { useState, useEffect } from 'react';
// @ts-ignore - Fallback to v5 syntax due to environment issues with v6 exports
// Fix: Updated imports to React Router v6
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import KnowledgeGrid from './components/KnowledgeGrid';
import AssetUpload from './components/AssetUpload';
import ReviewQueue from './components/ReviewQueue';
import AuthPage from './components/AuthPage';
import { AppState, User, UserRole, KnowledgeAsset, AssetStatus, Project } from './types';
import { INITIAL_ASSETS, INITIAL_PROJECTS, MOCK_USERS } from './backend-logic';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const sUsers = localStorage.getItem('v_users');
    const sAssets = localStorage.getItem('v_assets');
    const sUser = localStorage.getItem('v_curr');
    return {
      currentUser: sUser ? JSON.parse(sUser) : null,
      assets: sAssets ? JSON.parse(sAssets) : INITIAL_ASSETS,
      projects: INITIAL_PROJECTS,
      reviews: [],
      users: sUsers ? JSON.parse(sUsers) : MOCK_USERS,
      // Added gamificationConfig to satisfy AppState interface requirements
      gamificationConfig: {
        uploadPoints: 10,
        reviewPoints: 5,
        approvalPoints: 20,
        canonicalPoints: 50
      }
    };
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!state.currentUser);

  useEffect(() => {
    localStorage.setItem('v_users', JSON.stringify(state.users));
    localStorage.setItem('v_assets', JSON.stringify(state.assets));
    if (state.currentUser) {
      localStorage.setItem('v_curr', JSON.stringify(state.currentUser));
    } else {
      localStorage.removeItem('v_curr');
    }
  }, [state.users, state.assets, state.currentUser]);

  const handleLogin = (user: User) => {
    setState(prev => ({ ...prev, currentUser: user }));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
    setIsAuthenticated(false);
  };

  const handleUpload = (newAsset: KnowledgeAsset) => {
    setState(prev => {
      const updatedUser = prev.currentUser ? {
        ...prev.currentUser,
        points: prev.currentUser.points + 10
      } : null;
      const updatedUsers = prev.users.map(u => u.id === updatedUser?.id ? updatedUser : u);
      return {
        ...prev,
        assets: [newAsset, ...prev.assets],
        currentUser: updatedUser,
        users: updatedUsers
      };
    });
  };

  const handleReview = (assetId: string, status: AssetStatus, feedback: string) => {
    setState(prev => {
      const rewardPoints = status === AssetStatus.CANONICAL ? 50 : status === AssetStatus.APPROVED ? 20 : 0;
      const asset = prev.assets.find(a => a.id === assetId);
      const updatedUsers = prev.users.map(u => {
        if (asset && u.id === asset.authorId) {
          return { ...u, points: u.points + rewardPoints };
        }
        return u;
      });

      return {
        ...prev,
        assets: prev.assets.map(a => a.id === assetId ? { ...a, status, updatedAt: new Date().toISOString() } : a),
        users: updatedUsers,
        reviews: [
          {
            id: Math.random().toString(36).substr(2, 9),
            assetId,
            reviewerId: prev.currentUser?.id || 'sys',
            feedback,
            status,
            timestamp: new Date().toISOString(),
            complianceFlag: false
          },
          ...prev.reviews
        ]
      };
    });
  };

  if (!isAuthenticated) {
    return <AuthPage existingUsers={state.users} onLogin={handleLogin} onRegister={(u) => setState(p => ({...p, users: [...p.users, u]}))} />;
  }

  return (
    <Router>
      <Layout user={state.currentUser} onLogout={handleLogout}>
        {/* Fix: Replaced Switch with Routes, removed 'exact' prop, changed 'render' to 'element', and replaced Redirect with Navigate for v6 compatibility */}
        <Routes>
          <Route path="/" element={<Dashboard user={state.currentUser} assets={state.assets} projects={state.projects} />} />
          <Route path="/grid" element={<KnowledgeGrid assets={state.assets} projects={state.projects} users={state.users} />} />
          <Route path="/upload" element={state.currentUser?.role === UserRole.CONSULTANT ? <AssetUpload user={state.currentUser} projects={state.projects} onUpload={handleUpload} /> : <Navigate to="/" replace />} />
          <Route path="/review" element={state.currentUser?.role !== UserRole.CONSULTANT ? <ReviewQueue user={state.currentUser} pendingAssets={state.assets.filter(a => a.status === AssetStatus.PENDING)} projects={state.projects} users={state.users} onReview={handleReview} /> : <Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
