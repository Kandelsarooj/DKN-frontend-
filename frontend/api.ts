
import { User, KnowledgeAsset, Project, AssetStatus } from './types';

// The production URL for PythonAnywhere
const PROD_URL = `https://sarojkandel.pythonanywhere.com/api`;

// Determine base URL with fallback
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:8000/api' 
  : PROD_URL; 

const getHeaders = () => {
  const token = localStorage.getItem('v_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

export const apiService = {
  checkHealth: async (): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE_URL}/projects/`, { method: 'HEAD' });
      return res.ok;
    } catch (e) {
      return false;
    }
  },

  login: async (email: string): Promise<User> => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      if (data.token) localStorage.setItem('v_token', data.token);
      return data.user;
    } catch (e) {
      console.warn("API Login failed, using local mock auth");
      throw e;
    }
  },

  fetchAssets: async (): Promise<KnowledgeAsset[]> => {
    try {
      const res = await fetch(`${API_BASE_URL}/assets/`, { headers: getHeaders() });
      if (!res.ok) throw new Error('Failed to fetch assets');
      const data = await res.json();
      return data.map((a: any) => ({
        ...a,
        authorId: a.author,
        projectId: a.project
      }));
    } catch (e) {
      console.error("API Fetch error:", e);
      throw e;
    }
  },

  submitAsset: async (assetData: Partial<KnowledgeAsset>): Promise<KnowledgeAsset> => {
    const payload = {
      title: assetData.title,
      category: assetData.category,
      industry: assetData.industry,
      region: assetData.region,
      content: assetData.content,
      author: assetData.authorId,
      project: assetData.projectId,
      tags: assetData.tags,
      status: 'PENDING'
    };
    const res = await fetch(`${API_BASE_URL}/assets/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Submission error');
    return await res.json();
  },

  reviewAsset: async (assetId: string, status: AssetStatus, feedback: string): Promise<any> => {
    const res = await fetch(`${API_BASE_URL}/assets/${assetId}/review/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ status, feedback })
    });
    if (!res.ok) throw new Error('Review submission failed');
    return await res.json();
  }
};
