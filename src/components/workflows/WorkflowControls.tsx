import type { SortField } from '../../utils/workflowView';
import { Search, SortAsc, SortDesc } from 'lucide-react';

interface WorkflowControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  sortField: SortField;
  onSortFieldChange: (value: SortField) => void;
  sortOrder: 'asc' | 'desc';
  onSortOrderChange: (value: 'asc' | 'desc') => void;
}

export function WorkflowControls({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortField,
  onSortFieldChange,
  sortOrder,
  onSortOrderChange,
}: WorkflowControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-4">
      <div className="relative flex-1">
        <Search aria-hidden="true" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="search"
          aria-label="Search workflows"
          placeholder="Search workflows..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>
      
      <select
        aria-label="Filter workflows by status"
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value)}
        className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="paused">Paused</option>
        <option value="error">Error</option>
      </select>

      <div className="flex items-center gap-2">
        <select
          aria-label="Sort workflows by"
          value={sortField}
          onChange={(e) => onSortFieldChange(e.target.value === 'name' ? 'name' : 'updatedAt')}
          className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="updatedAt">Last Updated</option>
          <option value="name">Name</option>
        </select>

        <button
          type="button"
          aria-label={`Sort order: ${sortOrder === 'asc' ? 'ascending' : 'descending'}. Reverse order`}
          onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
          className="p-2 rounded-md hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          {sortOrder === 'asc' ? (
            <SortAsc aria-hidden="true" className="h-5 w-5 text-gray-500" />
          ) : (
            <SortDesc aria-hidden="true" className="h-5 w-5 text-gray-500" />
          )}
        </button>
      </div>
    </div>
  );
}