import type { Workflow } from '../types';

export type SortField = 'name' | 'updatedAt';
export type SortOrder = 'asc' | 'desc';

export function workflowView(workflows: Workflow[], search: string, status: string, field: SortField, order: SortOrder, requestedPage: number, pageSize = 5) {
  const query = search.trim().toLowerCase();
  const sign = order === 'asc' ? 1 : -1;
  const filtered = workflows.filter(w => (status === 'all' || w.status === status) && w.name.toLowerCase().includes(query))
    .sort((a, b) => sign * (field === 'name' ? a.name.localeCompare(b.name) : a.updatedAt.getTime() - b.updatedAt.getTime()));
  const totalPages = Math.ceil(filtered.length / pageSize);
  const page = Math.max(1, Math.min(requestedPage, totalPages || 1));
  return { page, totalPages, totalMatches: filtered.length, paginatedWorkflows: filtered.slice((page - 1) * pageSize, page * pageSize) };
}
