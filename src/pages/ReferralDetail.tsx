import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft,
  FileText,
  MessageSquare,
  Clock,
  Link2,
  CheckCircle2,
  Circle,
  User,
  Phone,
  Mail,
  MapPin,
  Shield,
  Calendar,
  Stethoscope,
  Download,
  Send,
} from 'lucide-react';
import { mockReferrals, staffMembers } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import ChannelBadge from '../components/ChannelBadge';

const tabs = [
  { id: 'summary', label: 'Summary', icon: User },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'communications', label: 'Communications', icon: MessageSquare },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'linked', label: 'Linked Records', icon: Link2 },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function ReferralDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>('summary');

  const referral = mockReferrals.find((r) => r.id === id);

  if (!referral) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-slate-700">Referral not found</p>
          <button
            onClick={() => navigate('/queue')}
            className="mt-4 text-sm font-medium text-arch-600 hover:text-arch-800"
          >
            Back to queue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6">
      <button
        onClick={() => navigate('/queue')}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Queue
      </button>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{referral.patient.name}</h1>
            <StatusBadge status={referral.status} />
          </div>
          <div className="mt-1 flex items-center gap-3 text-sm text-slate-500">
            <span>{referral.id}</span>
            <span>&middot;</span>
            <ChannelBadge channel={referral.channel} />
            <span>&middot;</span>
            <span>Received {referral.receivedDate}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-arch-500 focus:outline-none">
            <option value="">Change Status</option>
            <option>Received</option>
            <option>In Review</option>
            <option>Pending Records</option>
            <option>Ready to Schedule</option>
            <option>Scheduled</option>
            <option>Completed</option>
            <option>Declined</option>
          </select>
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-arch-500 focus:outline-none">
            <option value="">Assign To</option>
            {staffMembers.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button className="rounded-lg bg-arch-600 px-4 py-2 text-sm font-medium text-white hover:bg-arch-700">
            <Calendar className="mr-1.5 inline h-4 w-4" />
            Schedule
          </button>
        </div>
      </div>

      <div className="mb-6 border-b border-slate-200">
        <nav className="flex gap-1 overflow-x-auto">
          {tabs.map(({ id: tabId, label, icon: Icon }) => (
            <button
              key={tabId}
              onClick={() => setActiveTab(tabId)}
              className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tabId
                  ? 'border-arch-600 text-arch-600'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'summary' && <SummaryTab referral={referral} />}
      {activeTab === 'documents' && <DocumentsTab referral={referral} />}
      {activeTab === 'communications' && <CommunicationsTab referral={referral} />}
      {activeTab === 'timeline' && <TimelineTab referral={referral} />}
      {activeTab === 'linked' && <LinkedTab referral={referral} />}
    </div>
  );
}

function SummaryTab({ referral }: { referral: (typeof mockReferrals)[0] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card title="Patient Information">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoRow icon={User} label="Name" value={referral.patient.name} />
            <InfoRow icon={Calendar} label="Date of Birth" value={referral.patient.dob} />
            <InfoRow icon={User} label="Gender" value={referral.patient.gender} />
            <InfoRow icon={Phone} label="Phone" value={referral.patient.phone} />
            <InfoRow icon={Mail} label="Email" value={referral.patient.email || 'Not provided'} />
            <InfoRow icon={MapPin} label="Address" value={referral.patient.address} />
            <InfoRow icon={MessageSquare} label="Language" value={referral.patient.preferredLanguage} />
            <InfoRow icon={User} label="Emergency Contact" value={referral.patient.emergencyContact} />
          </div>
        </Card>

        <Card title="Insurance Information">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoRow icon={Shield} label="Payer" value={referral.insurance.payer} />
            <InfoRow icon={Shield} label="Member ID" value={referral.insurance.memberId} />
            <InfoRow icon={Shield} label="Group Number" value={referral.insurance.groupNumber} />
            <InfoRow
              icon={Shield}
              label="Authorization"
              value={referral.insurance.authorizationNumber || 'Not on file'}
            />
            <div className="sm:col-span-2">
              <EligibilityBadge status={referral.insurance.eligibilityStatus} />
            </div>
          </div>
        </Card>

        <Card title="Clinical Context">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoRow icon={Stethoscope} label="Service Requested" value={referral.serviceType} />
            <InfoRow icon={Stethoscope} label="Diagnosis" value={referral.diagnosis} />
          </div>
          {referral.notes && (
            <div className="mt-4 rounded-lg bg-amber-50 p-3">
              <p className="text-xs font-medium text-amber-700">Notes</p>
              <p className="mt-1 text-sm text-amber-900">{referral.notes}</p>
            </div>
          )}
        </Card>

        <Card title="Referring Provider">
          {referral.referringProvider.name ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoRow icon={User} label="Provider" value={referral.referringProvider.name} />
              <InfoRow icon={Stethoscope} label="NPI" value={referral.referringProvider.npi} />
              <InfoRow icon={MapPin} label="Practice" value={referral.referringProvider.practice} />
              <InfoRow icon={Phone} label="Phone" value={referral.referringProvider.phone} />
            </div>
          ) : (
            <p className="text-sm italic text-slate-400">No referring provider — self-referred patient</p>
          )}
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="Completeness Checklist">
          <div className="space-y-3">
            {referral.completeness.map((item, i) => (
              <div key={i} className="flex items-center gap-2.5">
                {item.complete ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300" />
                )}
                <span
                  className={`text-sm ${
                    item.complete ? 'text-slate-700' : 'font-medium text-slate-900'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Overall</span>
              <span className="font-semibold text-slate-900">
                {Math.round(
                  (referral.completeness.filter((c) => c.complete).length /
                    referral.completeness.length) *
                    100,
                )}
                %
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{
                  width: `${Math.round(
                    (referral.completeness.filter((c) => c.complete).length /
                      referral.completeness.length) *
                      100,
                  )}%`,
                }}
              />
            </div>
          </div>
        </Card>

        <Card title="Quick Actions">
          <div className="space-y-2">
            <ActionButton icon={Send} label="Request Missing Records" />
            <ActionButton icon={Phone} label="Call Patient" />
            <ActionButton icon={Mail} label="Send Patient Reminder" />
            <ActionButton icon={Send} label="Notify Referring Provider" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function DocumentsTab({ referral }: { referral: (typeof mockReferrals)[0] }) {
  return (
    <div className="max-w-4xl">
      {referral.documents.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {referral.documents.map((doc, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-arch-50">
                <FileText className="h-6 w-6 text-arch-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">{doc.name}</p>
                <p className="text-xs text-slate-400">
                  {doc.type} &middot; {doc.date}
                </p>
              </div>
              <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <Download className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState message="No documents attached to this referral yet." />
      )}

      <div className="mt-6 flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white p-8">
        <div className="text-center">
          <FileText className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2 text-sm font-medium text-slate-600">Upload Document</p>
          <p className="mt-1 text-xs text-slate-400">
            Drag & drop or click to browse (PDF, JPEG, PNG)
          </p>
        </div>
      </div>
    </div>
  );
}

function CommunicationsTab({ referral }: { referral: (typeof mockReferrals)[0] }) {
  const directionConfig = {
    Inbound: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700' },
    Outbound: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700' },
    Internal: { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700' },
  };

  return (
    <div className="max-w-4xl space-y-4">
      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 rounded-lg bg-arch-600 px-4 py-2 text-sm font-medium text-white hover:bg-arch-700">
          <MessageSquare className="h-4 w-4" />
          Add Note
        </button>
      </div>
      {referral.communications.length > 0 ? (
        referral.communications.map((comm, i) => {
          const dc = directionConfig[comm.direction];
          return (
            <div
              key={i}
              className={`rounded-xl border ${dc.border} ${dc.bg} p-4`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold uppercase ${dc.text}`}>
                      {comm.direction}
                    </span>
                    <span className="text-xs text-slate-400">&middot;</span>
                    <span className="text-xs font-medium text-slate-500">{comm.type}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-800">{comm.summary}</p>
                </div>
                <div className="whitespace-nowrap text-right">
                  <p className="text-xs text-slate-500">{comm.timestamp}</p>
                  <p className="text-xs text-slate-400">{comm.actor}</p>
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <EmptyState message="No communications logged for this referral yet." />
      )}
    </div>
  );
}

function TimelineTab({ referral }: { referral: (typeof mockReferrals)[0] }) {
  return (
    <div className="max-w-3xl">
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-200" />
        <div className="space-y-6">
          {referral.timeline.map((event, i) => (
            <div key={i} className="relative flex gap-4 pl-10">
              <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-arch-500 bg-white" />
              <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-medium text-slate-900">{event.action}</p>
                {event.details && (
                  <p className="mt-1 text-xs text-slate-500">{event.details}</p>
                )}
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                  <span>{event.timestamp}</span>
                  <span>&middot;</span>
                  <span>{event.actor}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LinkedTab({ referral }: { referral: (typeof mockReferrals)[0] }) {
  return (
    <div className="max-w-3xl space-y-4">
      <Card title="Linked Appointment">
        {referral.appointmentDate ? (
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50">
              <Calendar className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">
                Appointment on {referral.appointmentDate}
              </p>
              <p className="text-xs text-slate-400">With Dr. Anderson — Arch Health Podiatry</p>
            </div>
          </div>
        ) : (
          <p className="text-sm italic text-slate-400">No appointment linked yet.</p>
        )}
      </Card>

      <Card title="Patient Record">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50">
            <User className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">{referral.patient.name}</p>
            <p className="text-xs text-slate-400">
              DOB: {referral.patient.dob} &middot; MRN: MRN-{referral.id.split('-')[2]}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </h3>
      {children}
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 text-slate-400" />
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function EligibilityBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string }> = {
    Verified: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
    Pending: { bg: 'bg-amber-50', text: 'text-amber-700' },
    Failed: { bg: 'bg-red-50', text: 'text-red-700' },
    'Not Checked': { bg: 'bg-slate-100', text: 'text-slate-500' },
  };
  const c = config[status] || config['Not Checked'];
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-400">Eligibility</span>
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${c.bg} ${c.text}`}>
        {status}
      </span>
    </div>
  );
}

function ActionButton({ icon: Icon, label }: { icon: typeof Send; label: string }) {
  return (
    <button className="flex w-full items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
      <Icon className="h-4 w-4 text-slate-400" />
      {label}
    </button>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-12">
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  );
}
