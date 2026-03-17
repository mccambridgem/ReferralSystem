import { useState } from 'react';
import {
  Phone,
  User,
  Calendar,
  Shield,
  Stethoscope,
  Search,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';

type Step = 'caller' | 'patient' | 'insurance' | 'referral' | 'review';

const steps: { id: Step; label: string; icon: typeof User }[] = [
  { id: 'caller', label: 'Caller Info', icon: Phone },
  { id: 'patient', label: 'Patient', icon: User },
  { id: 'insurance', label: 'Insurance', icon: Shield },
  { id: 'referral', label: 'Referral Details', icon: Stethoscope },
  { id: 'review', label: 'Review', icon: CheckCircle2 },
];

export default function PhoneIntake() {
  const [currentStep, setCurrentStep] = useState<Step>('caller');
  const [showMatchResult, setShowMatchResult] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    callerType: '',
    callerName: '',
    callerPhone: '',
    callerRelation: '',
    patientName: '',
    patientDob: '',
    patientGender: '',
    patientPhone: '',
    patientEmail: '',
    patientAddress: '',
    patientLanguage: 'English',
    insurancePayer: '',
    insuranceMemberId: '',
    insuranceGroupNumber: '',
    referringProviderName: '',
    referringProviderNpi: '',
    referringProviderPractice: '',
    referringProviderPhone: '',
    referringProviderFax: '',
    serviceType: '',
    diagnosis: '',
    urgency: 'Routine',
    notes: '',
  });

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const stepIdx = steps.findIndex((s) => s.id === currentStep);

  function next() {
    if (stepIdx < steps.length - 1) {
      setCurrentStep(steps[stepIdx + 1].id);
    }
  }
  function prev() {
    if (stepIdx > 0) {
      setCurrentStep(steps[stepIdx - 1].id);
    }
  }

  if (submitted) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Referral Created</h2>
          <p className="mt-2 text-sm text-slate-500">
            Referral REF-2026-009 has been created and added to the queue. Duplicate check is running
            in the background.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setCurrentStep('caller');
              setShowMatchResult(false);
              setForm({
                callerType: '',
                callerName: '',
                callerPhone: '',
                callerRelation: '',
                patientName: '',
                patientDob: '',
                patientGender: '',
                patientPhone: '',
                patientEmail: '',
                patientAddress: '',
                patientLanguage: 'English',
                insurancePayer: '',
                insuranceMemberId: '',
                insuranceGroupNumber: '',
                referringProviderName: '',
                referringProviderNpi: '',
                referringProviderPractice: '',
                referringProviderPhone: '',
                referringProviderFax: '',
                serviceType: '',
                diagnosis: '',
                urgency: 'Routine',
                notes: '',
              });
            }}
            className="mt-6 rounded-lg bg-arch-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-arch-700"
          >
            Start New Intake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Phone Intake</h1>
        <p className="mt-1 text-sm text-slate-500">
          Capture referral information from phone calls
        </p>
      </div>

      <div className="mb-8 flex items-center gap-1 overflow-x-auto">
        {steps.map((step, i) => {
          const isActive = step.id === currentStep;
          const isDone = i < stepIdx;
          const Icon = step.icon;
          return (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => setCurrentStep(step.id)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-arch-50 text-arch-700'
                    : isDone
                      ? 'text-emerald-600 hover:bg-emerald-50'
                      : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                    isActive
                      ? 'bg-arch-600 text-white'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                </div>
                <span className="hidden sm:inline">{step.label}</span>
              </button>
              {i < steps.length - 1 && (
                <ChevronRight className="mx-1 h-4 w-4 text-slate-300" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
        {currentStep === 'caller' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Caller Information</h2>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Caller Type</label>
              <div className="flex gap-3">
                {['Patient', 'Referring Office', 'Family / Caregiver'].map((t) => (
                  <button
                    key={t}
                    onClick={() => update('callerType', t)}
                    className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                      form.callerType === t
                        ? 'border-arch-500 bg-arch-50 text-arch-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <FormField label="Caller Name" value={form.callerName} onChange={(v) => update('callerName', v)} />
            <FormField label="Caller Phone" value={form.callerPhone} onChange={(v) => update('callerPhone', v)} placeholder="(555) 000-0000" />
            {form.callerType === 'Family / Caregiver' && (
              <FormField label="Relationship to Patient" value={form.callerRelation} onChange={(v) => update('callerRelation', v)} />
            )}
          </div>
        )}

        {currentStep === 'patient' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Patient Information</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Patient Name" value={form.patientName} onChange={(v) => update('patientName', v)} />
              <FormField label="Date of Birth" type="date" value={form.patientDob} onChange={(v) => update('patientDob', v)} />
            </div>
            {form.patientName && form.patientDob && (
              <div>
                <button
                  onClick={() => setShowMatchResult(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-arch-200 bg-arch-50 px-4 py-2 text-sm font-medium text-arch-700 hover:bg-arch-100"
                >
                  <Search className="h-4 w-4" />
                  Check for Existing Referral
                </button>
                {showMatchResult && (
                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-5 w-5 text-amber-500" />
                      <div>
                        <p className="text-sm font-medium text-amber-800">
                          Possible match found
                        </p>
                        <p className="mt-1 text-xs text-amber-700">
                          A referral for "Maria Garcia" (DOB: 1958-04-12) from Dr. Sarah Chen was received via fax on March 14. Status: Ready to Schedule.
                        </p>
                        <div className="mt-3 flex gap-2">
                          <button className="rounded-md bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700">
                            Link to Existing
                          </button>
                          <button className="rounded-md border border-amber-300 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-100">
                            Create New
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Gender</label>
                <select
                  value={form.patientGender}
                  onChange={(e) => update('patientGender', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
                >
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <FormField label="Phone" value={form.patientPhone} onChange={(v) => update('patientPhone', v)} />
              <FormField label="Email" value={form.patientEmail} onChange={(v) => update('patientEmail', v)} />
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Language</label>
                <select
                  value={form.patientLanguage}
                  onChange={(e) => update('patientLanguage', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>Mandarin</option>
                  <option>Vietnamese</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <FormField label="Address" value={form.patientAddress} onChange={(v) => update('patientAddress', v)} />
          </div>
        )}

        {currentStep === 'insurance' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Insurance Information</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Payer</label>
                <select
                  value={form.insurancePayer}
                  onChange={(e) => update('insurancePayer', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
                >
                  <option value="">Select payer</option>
                  <option>Blue Cross Blue Shield</option>
                  <option>Aetna</option>
                  <option>UnitedHealthcare</option>
                  <option>Cigna</option>
                  <option>Humana</option>
                  <option>Medicare</option>
                  <option>Medicaid</option>
                  <option>Other</option>
                </select>
              </div>
              <FormField label="Member ID" value={form.insuranceMemberId} onChange={(v) => update('insuranceMemberId', v)} />
              <FormField label="Group Number" value={form.insuranceGroupNumber} onChange={(v) => update('insuranceGroupNumber', v)} />
            </div>
            <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center">
              <Shield className="mx-auto h-6 w-6 text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">Upload insurance card images (optional)</p>
              <p className="text-xs text-slate-400">Front and back — JPEG or PNG</p>
            </div>
          </div>
        )}

        {currentStep === 'referral' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Referral Details</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Referring Provider" value={form.referringProviderName} onChange={(v) => update('referringProviderName', v)} placeholder="Dr. name" />
              <FormField label="NPI" value={form.referringProviderNpi} onChange={(v) => update('referringProviderNpi', v)} />
              <FormField label="Practice Name" value={form.referringProviderPractice} onChange={(v) => update('referringProviderPractice', v)} />
              <FormField label="Provider Phone" value={form.referringProviderPhone} onChange={(v) => update('referringProviderPhone', v)} />
              <FormField label="Provider Fax" value={form.referringProviderFax} onChange={(v) => update('referringProviderFax', v)} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Service Type</label>
                <select
                  value={form.serviceType}
                  onChange={(e) => update('serviceType', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
                >
                  <option value="">Select service</option>
                  <option>Wound Care</option>
                  <option>Surgical Consult</option>
                  <option>Diabetic Foot Exam</option>
                  <option>General Podiatry</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Urgency</label>
                <div className="flex gap-2">
                  {['Routine', 'Urgent', 'Emergent'].map((u) => (
                    <button
                      key={u}
                      onClick={() => update('urgency', u)}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                        form.urgency === u
                          ? u === 'Emergent'
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : u === 'Urgent'
                              ? 'border-amber-500 bg-amber-50 text-amber-700'
                              : 'border-arch-500 bg-arch-50 text-arch-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Diagnosis / Reason for Referral</label>
              <textarea
                value={form.diagnosis}
                onChange={(e) => update('diagnosis', e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
                placeholder="Describe the reason for referral..."
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
                placeholder="Additional notes from the call..."
              />
            </div>
          </div>
        )}

        {currentStep === 'review' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Review & Submit</h2>
            <div className="space-y-4">
              <ReviewSection title="Caller" items={[
                ['Type', form.callerType || '—'],
                ['Name', form.callerName || '—'],
                ['Phone', form.callerPhone || '—'],
              ]} />
              <ReviewSection title="Patient" items={[
                ['Name', form.patientName || '—'],
                ['DOB', form.patientDob || '—'],
                ['Phone', form.patientPhone || '—'],
              ]} />
              <ReviewSection title="Insurance" items={[
                ['Payer', form.insurancePayer || '—'],
                ['Member ID', form.insuranceMemberId || '—'],
              ]} />
              <ReviewSection title="Referral" items={[
                ['Referring Provider', form.referringProviderName || '—'],
                ['Service', form.serviceType || '—'],
                ['Urgency', form.urgency],
                ['Diagnosis', form.diagnosis || '—'],
              ]} />
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
          <button
            onClick={prev}
            disabled={stepIdx === 0}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-30"
          >
            Previous
          </button>
          {currentStep === 'review' ? (
            <button
              onClick={() => setSubmitted(true)}
              className="rounded-lg bg-emerald-600 px-6 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Submit Referral
            </button>
          ) : (
            <button
              onClick={next}
              className="rounded-lg bg-arch-600 px-6 py-2 text-sm font-medium text-white hover:bg-arch-700"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
      />
    </div>
  );
}

function ReviewSection({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {items.map(([k, v], i) => (
          <div key={i}>
            <span className="text-xs text-slate-400">{k}: </span>
            <span className="text-sm text-slate-800">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
