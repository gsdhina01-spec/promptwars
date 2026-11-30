export const STORAGE_KEY = 'smart_campus_issues_v1';

export const CATEGORIES = ['Hostel', 'Wi-Fi', 'Lab', 'Transport'];

export const PRIORITIES = ['Low', 'Medium', 'High'];

export const STATUSES = ['Open', 'Resolved'];

export const CATEGORY_STYLES = {
  Hostel: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  'Wi-Fi': 'bg-sky-50 text-sky-700 ring-sky-600/20',
  Lab: 'bg-violet-50 text-violet-700 ring-violet-600/20',
  Transport: 'bg-teal-50 text-teal-700 ring-teal-600/20',
};

export const PRIORITY_STYLES = {
  Low: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  Medium: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  High: 'bg-rose-50 text-rose-700 ring-rose-600/20',
};

export const STATUS_STYLES = {
  Open: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  Resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
};

export const SAMPLE_ISSUES = [
  {
    id: 'issue-sample-1',
    title: 'Frequent Wi-Fi dropouts in Library 3rd Floor',
    category: 'Wi-Fi',
    priority: 'High',
    description:
      'Campus Eduroam disconnects every 10–15 minutes near the quiet study carrels on the 3rd floor of the Central Library, making video lectures unusable.',
    status: 'Open',
    createdAt: '2026-11-29T14:30:00.000Z',
  },
  {
    id: 'issue-sample-2',
    title: 'No hot water in Hostel Block B (2nd Floor)',
    category: 'Hostel',
    priority: 'High',
    description:
      'The solar water heater supply in Block B Wing 2 has been running cold since yesterday morning. Students have to use buckets from the ground floor.',
    status: 'Open',
    createdAt: '2026-11-30T07:45:00.000Z',
  },
  {
    id: 'issue-sample-3',
    title: 'Oscilloscope #4 calibration error in Electronics Lab',
    category: 'Lab',
    priority: 'Medium',
    description:
      'Bench 4 digital oscilloscope in ECE Lab 204 fails self-calibration on Channel 2 and shows a constant +1.2V DC offset during signal measurements.',
    status: 'Open',
    createdAt: '2026-11-28T11:15:00.000Z',
  },
  {
    id: 'issue-sample-4',
    title: 'Evening Shuttle Route 2 delayed by 20 minutes',
    category: 'Transport',
    priority: 'Low',
    description:
      'The 6:00 PM Main Gate to North Campus shuttle has been arriving at 6:20 PM all week. Updated timing or an extra bus during peak hours would help.',
    status: 'Resolved',
    createdAt: '2026-11-26T18:20:00.000Z',
  },
];
