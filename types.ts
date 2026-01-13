
export enum UserRole {
  CONSULTANT = 'CONSULTANT',
  KNOWLEDGE_CHAMPION = 'KNOWLEDGE_CHAMPION',
  COMPLIANCE_OFFICER = 'COMPLIANCE_OFFICER',
  SYSTEM_ADMIN = 'SYSTEM_ADMIN'
}

export enum AssetStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANONICAL = 'CANONICAL'
}

export interface GamificationConfig {
  uploadPoints: number;
  reviewPoints: number;
  approvalPoints: number;
  canonicalPoints: number;
}

export interface Comment {
  id: string;
  assetId: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: string;
}

// Added ReviewAudit interface to fix missing export in backend-logic.ts
export interface ReviewAudit {
  id: string;
  assetId: string;
  reviewerId: string;
  feedback: string;
  status: AssetStatus;
  timestamp: string;
  complianceFlag: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  points: number;
  level: number;
  badges: string[];
  region: string;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  description: string;
  region: string;
  lat?: number;
  lng?: number;
}

export interface KnowledgeAsset {
  id: string;
  title: string;
  category: string;
  industry: string;
  region: string;
  content: string;
  authorId: string;
  projectId: string;
  status: AssetStatus;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  views: number;
  comments?: Comment[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AppState {
  currentUser: User | null;
  assets: KnowledgeAsset[];
  projects: Project[];
  users: User[];
  gamificationConfig: GamificationConfig;
  // Added reviews to satisfy AppState interface usage in App.tsx
  reviews: ReviewAudit[];
}
