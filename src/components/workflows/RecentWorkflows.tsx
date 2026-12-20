import { useWorkflows } from '../../hooks/useWorkflows';
import { useWorkflowFilters } from '../../hooks/useWorkflowFilters';
import { WorkflowItem } from './WorkflowItem';
import { WorkflowControls } from './WorkflowControls';
import { Pagination } from '../common/Pagination';

export function RecentWorkflows() {
  const { workflows, updateWorkflowStatus, deleteWorkflow } = useWorkflows();
  const {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortField,
    setSortField,
    sortOrder,
    setSortOrder,
    page,
    setPage,
    totalPages,
    totalMatches,
    paginatedWorkflows,
  } = useWorkflowFilters(workflows);

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="p-6">
        <h2 className="text-lg font-medium text-gray-900">Recent Workflows</h2>
        
        <div className="mt-4">
          <WorkflowControls
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            sortField={sortField}
            onSortFieldChange={setSortField}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
          />
        </div>

        <p role="status" className="mt-2 text-sm text-gray-600">{totalMatches} {totalMatches === 1 ? 'workflow' : 'workflows'} found</p>
        <div className="mt-6 flow-root">
          {totalMatches === 0 ? (
            <div className="rounded-md border border-gray-200 p-4 text-sm text-gray-700">
              <p>No workflows match your search and status.</p>
              <button type="button" className="mt-2 font-medium text-indigo-700 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600" onClick={() => { setSearch(''); setStatusFilter('all'); }}>
                Clear filters
              </button>
            </div>
          ) : <ul className="-my-5 divide-y divide-gray-200">
            {paginatedWorkflows.map((workflow) => (
              <WorkflowItem 
                key={workflow.id} 
                workflow={workflow}
                onStatusChange={updateWorkflowStatus}
                onDelete={deleteWorkflow}
              />
            ))}
          </ul>}
        </div>

        <div className="mt-6">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}