import { ReferralStatus } from '../types/referral';

const statusConfig: Record<ReferralStatus, { bg: string; text: string; dot: string }> = {
  Received: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  'In Review': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  'Pending Records': { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500' },
  'Ready to Schedule': { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  Scheduled: { bg: 'bg-indigo-50', text: 'text-indigo-700', dot: 'bg-indigo-500' },
  Completed: { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  Declined: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  'No-Show / Cancelled': { bg: 'bg-rose-50', text: 'text-rose-700', dot: 'bg-rose-500' },
};

export default function StatusBadge({ status }: { status: ReferralStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${config.bg} ${config.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  );
}
