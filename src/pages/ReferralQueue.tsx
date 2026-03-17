import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, SortAsc, SortDesc, ChevronDown } from 'lucide-react';
import { mockReferrals } from '../data/mockData';
import { ReferralStatus, ReferralChannel, ServiceType } from '../types/referral';
import StatusBadge from '../components/StatusBadge';
import ChannelBadge from '../components/ChannelBadge';

type SortField = 'patient' | 'receivedDate' | 'status' | 'channel' | 'serviceType' | 'assignedTo';
type SortDir = 'asc' | 'desc';

function daysSince(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

function completenessPercent(items: { complete: boolean }[]) {
  if (!items.length) return 0;
  return Math.round((items.filter((i) => i.complete).length / items.length) * 100);
}

const allStatuses: ReferralStatus[] = [
  'Received',
  'In Review',
  'Pending Records',
  'Ready to Schedule',
  'Scheduled',
  'Completed',
  'Declined',
  'No-Show / Cancelled',
];
const allChannels: ReferralChannel[] = ['Fax', 'Phone', 'Online'];
const allServices: ServiceType[] = [
  'Wound Care',
  'Surgical Consult',
  'Diabetic Foot Exam',
  'General Podiatry',
];

export default function ReferralQueue() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReferralStatus | ''>('');
  const [channelFilter, setChannelFilter] = useState<ReferralChannel | ''>('');
  const [serviceFilter, setServiceFilter] = useState<ServiceType | ''>('');
  const [sortField, setSortField] = useState<SortField>('receivedDate');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...mockReferrals];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.patient.name.toLowerCase().includes(q) ||
          r.referringProvider.name.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q),
      );
    }
    if (statusFilter) list = list.filter((r) => r.status === statusFilter);
    if (channelFilter) list = list.filter((r) => r.channel === channelFilter);
    if (serviceFilter) list = list.filter((r) => r.serviceType === serviceFilter);

    list.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'patient':
          cmp = a.patient.name.localeCompare(b.patient.name);
          break;
        case 'receivedDate':
          cmp = new Date(a.receivedDate).getTime() - new Date(b.receivedDate).getTime();
          break;
        case 'status':
          cmp = allStatuses.indexOf(a.status) - allStatuses.indexOf(b.status);
          break;
        case 'channel':
          cmp = a.channel.localeCompare(b.channel);
          break;
        case 'serviceType':
          cmp = a.serviceType.localeCompare(b.serviceType);
          break;
        case 'assignedTo':
          cmp = (a.assignedTo || 'zzz').localeCompare(b.assignedTo || 'zzz');
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return list;
  }, [search, statusFilter, channelFilter, serviceFilter, sortField, sortDir]);

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronDown className="h-3 w-3 text-slate-300" />;
    return sortDir === 'asc' ? (
      <SortAsc className="h-3.5 w-3.5 text-arch-600" />
    ) : (
      <SortDesc className="h-3.5 w-3.5 text-arch-600" />
    );
  };

  const activeCount = filtered.filter(
    (r) => !['Completed', 'Declined', 'No-Show / Cancelled'].includes(r.status),
  ).length;

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Referral Queue</h1>
        <p className="mt-1 text-sm text-slate-500">
          {filtered.length} referrals total &middot; {activeCount} active
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by patient, provider, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
            showFilters || statusFilter || channelFilter || serviceFilter
              ? 'border-arch-500 bg-arch-50 text-arch-700'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Filter className="h-4 w-4" />
          Filters
          {(statusFilter || channelFilter || serviceFilter) && (
            <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-arch-600 text-[10px] font-bold text-white">
              {[statusFilter, channelFilter, serviceFilter].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ReferralStatus | '')}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
            >
              <option value="">All Statuses</option>
              {allStatuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Channel</label>
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as ReferralChannel | '')}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
            >
              <option value="">All Channels</option>
              {allChannels.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Service</label>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value as ServiceType | '')}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
            >
              <option value="">All Services</option>
              {allServices.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={() => {
              setStatusFilter('');
              setChannelFilter('');
              setServiceFilter('');
            }}
            className="mt-4 text-sm font-medium text-arch-600 hover:text-arch-800"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80">
                {[
                  { field: 'patient' as SortField, label: 'Patient' },
                  { field: 'channel' as SortField, label: 'Channel' },
                  { field: 'patient' as SortField, label: 'Referring Provider', sortable: false },
                  { field: 'serviceType' as SortField, label: 'Service' },
                  { field: 'status' as SortField, label: 'Status' },
                  { field: 'receivedDate' as SortField, label: 'Completeness', sortable: false },
                  { field: 'receivedDate' as SortField, label: 'Age' },
                  { field: 'assignedTo' as SortField, label: 'Assigned To' },
                ].map(({ field, label, sortable }, idx) => (
                  <th
                    key={idx}
                    onClick={sortable !== false ? () => toggleSort(field) : undefined}
                    className={`whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 ${
                      sortable !== false ? 'cursor-pointer select-none hover:text-slate-700' : ''
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      {label}
                      {sortable !== false && <SortIcon field={field} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => {
                const cp = completenessPercent(r.completeness);
                const age = daysSince(r.receivedDate);
                return (
                  <tr
                    key={r.id}
                    onClick={() => navigate(`/referral/${r.id}`)}
                    className="cursor-pointer transition-colors hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <div className="font-medium text-slate-900">{r.patient.name}</div>
                      <div className="text-xs text-slate-400">{r.id}</div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <ChannelBadge channel={r.channel} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <div className="text-slate-700">{r.referringProvider.name || '—'}</div>
                      <div className="text-xs text-slate-400">
                        {r.referringProvider.practice || 'Self-referred'}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                      {r.serviceType}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all ${
                              cp === 100
                                ? 'bg-emerald-500'
                                : cp >= 50
                                  ? 'bg-amber-400'
                                  : 'bg-red-400'
                            }`}
                            style={{ width: `${cp}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">{cp}%</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`text-sm font-medium ${
                          age >= 7
                            ? 'text-red-600'
                            : age >= 3
                              ? 'text-amber-600'
                              : 'text-slate-700'
                        }`}
                      >
                        {age}d
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                      {r.assignedTo || (
                        <span className="text-xs italic text-slate-400">Unassigned</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-sm text-slate-400">
                    No referrals match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
