import { useEffect, useMemo, useState } from 'react';
import { GraduationCap, Inbox, RotateCcw } from 'lucide-react';
import { IssueCard } from './components/IssueCard';
import { IssueFilters } from './components/IssueFilters';
import { IssueForm } from './components/IssueForm';
import { SummaryBar } from './components/SummaryBar';
import { SAMPLE_ISSUES } from './constants/issues';
import { loadIssues, saveIssues } from './utils/storage';

function createIssueId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `issue-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [issues, setIssues] = useState(loadIssues);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  useEffect(() => {
    saveIssues(issues);
  }, [issues]);

  const { totalCount, openCount, resolvedCount } = useMemo(() => {
    let open = 0;
    let resolved = 0;
    for (const issue of issues) {
      if (issue.status === 'Resolved') {
        resolved += 1;
      } else {
        open += 1;
      }
    }
    return {
      totalCount: issues.length,
      openCount: open,
      resolvedCount: resolved,
    };
  }, [issues]);

  const filteredIssues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return issues.filter((issue) => {
      if (statusFilter !== 'All' && issue.status !== statusFilter) {
        return false;
      }
      if (categoryFilter !== 'All' && issue.category !== categoryFilter) {
        return false;
      }
      if (priorityFilter !== 'All' && issue.priority !== priorityFilter) {
        return false;
      }
      if (query) {
        const matchesTitle = issue.title.toLowerCase().includes(query);
        const matchesDesc = issue.description.toLowerCase().includes(query);
        const matchesCategory = issue.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesCategory) {
          return false;
        }
      }
      return true;
    });
  }, [issues, searchQuery, statusFilter, categoryFilter, priorityFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'All' ||
    categoryFilter !== 'All' ||
    priorityFilter !== 'All';

  function handleAddIssue(newIssueData) {
    const newIssue = {
      id: createIssueId(),
      ...newIssueData,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    setIssues((prev) => [newIssue, ...prev]);
  }

  function handleToggleStatus(id) {
    setIssues((prev) =>
      prev.map((issue) =>
        issue.id === id
          ? { ...issue, status: issue.status === 'Open' ? 'Resolved' : 'Open' }
          : issue
      )
    );
  }

  function handleDeleteIssue(id) {
    setIssues((prev) => prev.filter((issue) => issue.id !== id));
  }

  function handleResetFilters() {
    setSearchQuery('');
    setStatusFilter('All');
    setCategoryFilter('All');
    setPriorityFilter('All');
  }

  function handleRestoreSamples() {
    setIssues(SAMPLE_ISSUES);
    handleResetFilters();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Smart Campus Issue Tracker
              </h1>
              <p className="text-sm text-slate-500">
                Report, track, and resolve student facility & IT issues across campus
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Auto-saved locally
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryBar
          totalCount={totalCount}
          openCount={openCount}
          resolvedCount={resolvedCount}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-6 lg:col-span-4">
            <IssueForm onAddIssue={handleAddIssue} />
          </div>

          <div className="space-y-4 lg:col-span-8">
            <IssueFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              priorityFilter={priorityFilter}
              onPriorityChange={setPriorityFilter}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={handleResetFilters}
            />

            <div className="flex items-center justify-between px-1 text-sm text-slate-500">
              <span>
                Showing <strong className="font-semibold text-slate-800">{filteredIssues.length}</strong>{' '}
                of <strong className="font-semibold text-slate-800">{totalCount}</strong>{' '}
                {totalCount === 1 ? 'issue' : 'issues'}
              </span>
            </div>

            {filteredIssues.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Inbox className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-slate-900">
                  {issues.length === 0 ? 'No issues reported yet' : 'No matching issues found'}
                </h2>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  {issues.length === 0
                    ? 'Submit a new campus issue using the form, or restore the sample student issues.'
                    : 'Try adjusting your search query or clearing the active filters.'}
                </p>
                {issues.length === 0 ? (
                  <button
                    type="button"
                    onClick={handleRestoreSamples}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Restore Sample Issues
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Clear Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredIssues.map((issue) => (
                  <IssueCard
                    key={issue.id}
                    issue={issue}
                    onToggleStatus={handleToggleStatus}
                    onDeleteIssue={handleDeleteIssue}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
