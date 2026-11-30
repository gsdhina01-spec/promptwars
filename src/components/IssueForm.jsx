import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../constants/issues';

const INITIAL_FORM = {
  title: '',
  category: CATEGORIES[0],
  priority: 'Medium',
  description: '',
};

/**
 * Form to submit a new campus issue with client-side validation.
 */
export function IssueForm({ onAddIssue }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = form.title.trim();
    const trimmedDescription = form.description.trim();

    const nextErrors = {};
    if (!trimmedTitle) {
      nextErrors.title = 'Please enter an issue title.';
    }
    if (!trimmedDescription) {
      nextErrors.description = 'Please provide a brief description.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onAddIssue({
      title: trimmedTitle,
      category: form.category,
      priority: form.priority,
      description: trimmedDescription,
    });

    setForm(INITIAL_FORM);
    setErrors({});
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">Report a New Issue</h2>
        <p className="mt-1 text-sm text-slate-500">
          Log campus maintenance, connectivity, lab, or transit problems.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="issue-title" className="block text-sm font-medium text-slate-700">
            Title
          </label>
          <input
            id="issue-title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g., Projector HDMI port broken in Room 302"
            maxLength={120}
            className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.title
                ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />
          {errors.title && <p className="mt-1 text-xs font-medium text-rose-600">{errors.title}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="issue-category" className="block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              id="issue-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="issue-priority" className="block text-sm font-medium text-slate-700">
              Priority
            </label>
            <select
              id="issue-priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="issue-description" className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="issue-description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Include exact building, floor, room number, or bus route..."
            maxLength={600}
            className={`mt-1.5 block w-full resize-y rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.description
                ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
            }`}
          />
          {errors.description && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.description}</p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Submit Issue
        </button>
      </form>
    </section>
  );
}
