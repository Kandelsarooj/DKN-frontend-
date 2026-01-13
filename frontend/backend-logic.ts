
import { UserRole, AssetStatus, KnowledgeAsset, User, Project } from './types';

export const INITIAL_PROJECTS: Project[] = [
  { id: 'p1', name: 'Cloud Upgrade 2025', code: 'CU25', description: 'Internal modernization project', region: 'EMEA' },
  { id: 'p2', name: 'Legacy Data Shift', code: 'LDS', description: 'Legacy system cloud transition', region: 'AMER' },
  { id: 'p3', name: 'AI Governance Plan', code: 'AGP', description: 'Enterprise AI rules', region: 'APAC' },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Miller', email: 'alex@velion.com', role: UserRole.CONSULTANT, points: 150, level: 2, badges: ['New Poster'], region: 'EMEA' },
  { id: 'u2', name: 'Sarah Chen', email: 'sarah@velion.com', role: UserRole.KNOWLEDGE_CHAMPION, points: 1250, level: 12, badges: ['Top Reviewer', 'Expert'], region: 'EMEA' },
  { id: 'u3', name: 'Mark Davis', email: 'mark@velion.com', role: UserRole.COMPLIANCE_OFFICER, points: 420, level: 4, badges: ['Safety First'], region: 'AMER' },
  { id: 'u4', name: 'Admin Control', email: 'admin@velion.com', role: UserRole.SYSTEM_ADMIN, points: 9999, level: 99, badges: ['System Architect'], region: 'EMEA' },
];

export const INITIAL_ASSETS: KnowledgeAsset[] = [
  {
    id: 'a1',
    title: 'Cloud Security Tips for Big Teams',
    category: 'How-To Guide',
    industry: 'Finance',
    region: 'EMEA',
    content: 'A simple list of best practices for keeping cloud data safe in large organizations.',
    authorId: 'u1',
    projectId: 'p2',
    status: AssetStatus.CANONICAL,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    tags: ['Cloud', 'Security'],
    views: 1240
  },
  {
    id: 'a2',
    title: 'New Data Rules for Europe and Middle East',
    category: 'Safety Checklist',
    industry: 'Logistics',
    region: 'EMEA',
    content: 'Checklist to make sure we follow data laws when moving info between regions.',
    authorId: 'u2',
    projectId: 'p1',
    status: AssetStatus.PENDING,
    createdAt: '2024-02-10T14:30:00Z',
    updatedAt: '2024-02-10T14:30:00Z',
    tags: ['Privacy', 'Legal'],
    views: 120
  }
];
