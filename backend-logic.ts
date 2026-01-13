
import { UserRole, AssetStatus, KnowledgeAsset, User, Project } from './types';

export const INITIAL_PROJECTS: Project[] = [
  { id: 'p1', name: 'Digital Transformation 2024', code: 'DT24', description: 'Internal modernization project', region: 'EMEA' },
  { id: 'p2', name: 'Cloud Migration X', code: 'CMX', description: 'Legacy system cloud transition', region: 'AMER' },
  { id: 'p3', name: 'AI Strategy Roadmap', code: 'AISR', description: 'Enterprise AI governance', region: 'APAC' },
];

export const MOCK_USERS: User[] = [
  // Added required level property to each user object
  { id: 'u1', name: 'Alex Consultant', email: 'alex@velion.com', role: UserRole.CONSULTANT, points: 150, level: 1, badges: ['Fast Starter'], region: 'EMEA' },
  { id: 'u2', name: 'Sarah Champion', email: 'sarah@velion.com', role: UserRole.KNOWLEDGE_CHAMPION, points: 1250, level: 5, badges: ['Gold Curator', 'Thought Leader'], region: 'EMEA' },
  { id: 'u3', name: 'Mark Officer', email: 'mark@velion.com', role: UserRole.COMPLIANCE_OFFICER, points: 420, level: 2, badges: ['Rigorous Auditor'], region: 'AMER' },
  { id: 'u4', name: 'Admin User', email: 'admin@velion.com', role: UserRole.SYSTEM_ADMIN, points: 0, level: 10, badges: ['System Admin'], region: 'EMEA' },
];

export const INITIAL_ASSETS: KnowledgeAsset[] = [
  {
    id: 'a1',
    title: 'Enterprise Architecture Pattern for Multi-Cloud',
    category: 'Technical Pattern',
    industry: 'Financial Services',
    region: 'EMEA',
    content: 'Standard blueprint for managing AWS/Azure/GCP connectivity in regulated markets.',
    authorId: 'u1',
    projectId: 'p2',
    status: AssetStatus.CANONICAL,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    tags: ['Cloud', 'Multi-tenant'],
    views: 1240
  },
  {
    id: 'a2',
    title: 'GDPR Compliance Strategy for Middle East Operations',
    category: 'Compliance Checklist',
    industry: 'Logistics',
    region: 'EMEA',
    content: 'Handling cross-border data residency between EU and Saudi Arabia.',
    authorId: 'u2',
    projectId: 'p1',
    status: AssetStatus.PENDING,
    createdAt: '2024-02-10T14:30:00Z',
    updatedAt: '2024-02-10T14:30:00Z',
    tags: ['GDPR', 'Legal'],
    views: 120
  }
];
