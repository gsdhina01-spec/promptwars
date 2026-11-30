import { CheckCircle2, RotateCcw, Trash2 } from 'lucide-react';
import { CATEGORY_STYLES, PRIORITY_STYLES, STATUS_STYLES } from '../constants/issues';
import { formatDateTime } from '../utils/storage';

/**
 * Individual campus issue card with status toggle and delete action.
 */
export function IssueCard({ issue, onToggleStatus, onDeleteIssue }) {
  const isResolved = issue.status === 'Resolved';
  const categoryClass = CATEGORY_STYLES[issue.category] ?? 'bg-slate-100 text-slate-700 ring-slate-500/20';
  const priorityClass = PRIORITY_STYLES[issue.priority] ?? 'bg-slate-100 text-slate-700 ring-slate-500/20';
  const statusClass = STATUS_STYLES[issue.status] ?? 'bg-slate-100 text-slate-700 ring-slate-500/20';

  return (
    <article
      className={`rounded-2xl border bg-white p-5 shadow-xs transition-all hover:shadow-sm ${
        isResolved ? 'border-slate-200/80 bg-slate-50/40' : 'border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusClass}`}
          >
            {issue.status}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${categoryClass}`}
          >
            {issue.category}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${priorityClass}`}
          >
            {issue.priority} Priority
          </span>
        </div>

        {issue.createdAt && (
          <time dateTime={issue.createdAt} className="text-xs text-slate-400">
            {formatDateTime(issue.createdAt)}
          </time>
        )}
      </div>

      <h3
        className={`mt-3 text-base font-semibold ${
          isResolved ? 'text-slate-500 line-through decoration-slate-300' : 'text-slate-900'
        }`}
      >
        {issue.title}
      </h3>

      <p className={`mt-1.5 text-sm leading-relaxed ${isResolved ? 'text-slate-500' : 'text-slate-600'}`}>
        {issue.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3.5">
        <button
          type="button"
          onClick={() => onToggleStatus(issue.id)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            isResolved
              ? 'border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
              : 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
          }`}
        >
          {isResolved ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reopen Issue
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Mark Resolved
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onDeleteIssue(issue.id)}
          aria-label={`Delete issue: ${issue.title}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}
