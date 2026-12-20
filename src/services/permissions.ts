import { UserRole } from '../types/compliance';

export type Permission =
  | 'policies.manage'
  | 'rules.manage'
  | 'agents.manage'
  | 'settings.system'
  | 'audit.view'
  | 'proposals.check'
  | 'violations.review'
  | 'corrections.decide'
  | 'profile.edit';

export interface PermissionDefinition {
  id: Permission;
  label: string;
  description: string;
  category: 'Governance' | 'Review Workflow' | 'Account';
  roles: Record<UserRole, boolean>;
}

export const PERMISSION_MATRIX: readonly PermissionDefinition[] = [
  {
    id: 'policies.manage',
    label: 'Manage Policies & Rulebooks',
    description: 'Add new regulatory frameworks and toggle Knowledge Base rulebooks between Active and Paused.',
    category: 'Governance',
    roles: { admin: true, reviewer: false },
  },
  {
    id: 'rules.manage',
    label: 'Manage Compliance Rules',
    description: 'Create, edit, toggle, delete, or load starter compliance rule packs in the 3-Step Studio.',
    category: 'Governance',
    roles: { admin: true, reviewer: false },
  },
  {
    id: 'agents.manage',
    label: 'Manage Custom AI Agents',
    description: 'Build new condition-based or document-based checking agents and delete custom agents.',
    category: 'Governance',
    roles: { admin: true, reviewer: false },
  },
  {
    id: 'settings.system',
    label: 'Manage System Settings',
    description: 'Configure backend API routing, view environment variable templates, and inspect system configuration.',
    category: 'Governance',
    roles: { admin: true, reviewer: false },
  },
  {
    id: 'proposals.check',
    label: 'Check & Draft Proposals',
    description: 'Upload documents, draft proposals, select active policy agents, and run compliance evaluations.',
    category: 'Review Workflow',
    roles: { admin: true, reviewer: true },
  },
  {
    id: 'violations.review',
    label: 'Review Violations & Citations',
    description: 'Inspect flagged clauses, reasoning trails, confidence scores, and Knowledge Base citations.',
    category: 'Review Workflow',
    roles: { admin: true, reviewer: true },
  },
  {
    id: 'corrections.decide',
    label: 'Accept, Edit, or Reject AI Corrections',
    description: 'Accept AI-suggested rewrites, apply custom edits, reject or revert fixes, and export clean documents.',
    category: 'Review Workflow',
    roles: { admin: true, reviewer: true },
  },
  {
    id: 'audit.view',
    label: 'View Audit Log & Certificates',
    description: 'Inspect compliance history and download verification reports.',
    category: 'Review Workflow',
    roles: { admin: true, reviewer: true },
  },
  {
    id: 'profile.edit',
    label: 'Edit Personal Profile & Theme',
    description: 'Update your own display name, organization, color scheme, and display preferences (role cannot be self-changed).',
    category: 'Account',
    roles: { admin: true, reviewer: true },
  },
] as const;

export const ADMIN_PRIVILEGES: readonly string[] = [
  'Add new policies and regulatory frameworks to the Knowledge Base',
  'Activate or pause Knowledge Base rulebooks',
  'Create, edit, enable/disable, and delete Studio compliance rules and starter packs',
  'Build and delete custom AI compliance-checking agents',
  'Configure backend API routes, environment templates, and system settings',
  'Full access to all Reviewer actions (check proposals, review violations, decide on AI corrections, view audit logs)',
] as const;

export const REVIEWER_PRIVILEGES: readonly string[] = [
  'Search active Knowledge Base policies and regulations (read-only)',
  'Upload, paste, or draft proposals for compliance checking',
  'Select active policy agents and run compliance audits on proposals',
  'Review flagged violations, plain-English explanations, and policy citations',
  'Accept, edit, reject, or revert AI-suggested clause corrections and export clean documents',
  'View audit logs, compliance certificates, and edit personal profile/theme preferences',
] as const;

export function hasPermission(role: UserRole, permission: Permission): boolean {
  const entry = PERMISSION_MATRIX.find((p) => p.id === permission);
  return entry ? entry.roles[role] : false;
}
