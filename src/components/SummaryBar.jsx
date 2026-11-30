import { CheckCircle2, ClipboardList, Clock } from 'lucide-react';

/**
 * Top summary bar displaying Total, Open, and Resolved issue counts.
 */
export function SummaryBar({ totalCount, openCount, resolvedCount }) {
  const stats = [
    {
      label: 'Total Issues',
      value: totalCount,
      icon: ClipboardList,
      iconBg: 'bg-indigo-50 text-indigo-600',
      valueColor: 'text-slate-900',
      accent: 'border-slate-200',
    },
    {
      label: 'Open Issues',
      value: openCount,
      icon: Clock,
      iconBg: 'bg-blue-50 text-blue-600',
      valueColor: 'text-blue-700',
      accent: 'border-blue-100',
    },
    {
      label: 'Resolved Issues',
      value: resolvedCount,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-700',
      accent: 'border-emerald-100',
    },
  ];

  return (
    <section aria-label="Issue summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon, iconBg, valueColor, accent }) => (
        <div
          key={label}
          className={`flex items-center justify-between rounded-2xl border ${accent} bg-white p-5 shadow-xs transition-shadow hover:shadow-sm`}
        >
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className={`mt-1 text-3xl font-bold tracking-tight ${valueColor}`}>{value}</p>
          </div>
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}>
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>
      ))}
    </section>
  );
}
