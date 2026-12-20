import { useState, useMemo } from 'react';
import { Workflow } from '../types';
import { workflowView, type SortField, type SortOrder } from '../utils/workflowView';

export function useWorkflowFilters(workflows: Workflow[]) {
  const [search, setSearchState] = useState('');
  const [statusFilter, setStatusFilterState] = useState('all');
  const [sortField, setSortFieldState] = useState<SortField>('updatedAt');
  const [sortOrder, setSortOrderState] = useState<SortOrder>('desc');
  const [requestedPage, setPage] = useState(1);
  const view = useMemo(() => workflowView(workflows, search, statusFilter, sortField, sortOrder, requestedPage), [workflows, search, statusFilter, sortField, sortOrder, requestedPage]);

  return {
    search, setSearch: (value: string) => { setSearchState(value); setPage(1); },
    statusFilter, setStatusFilter: (value: string) => { setStatusFilterState(value); setPage(1); },
    sortField, setSortField: (value: SortField) => { setSortFieldState(value); setPage(1); },
    sortOrder, setSortOrder: (value: SortOrder) => { setSortOrderState(value); setPage(1); },
    setPage, ...view,
  };
}
