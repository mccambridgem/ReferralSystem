import { useState } from 'react';
import {
  Calendar,
  Clock,
  User,
  Shield,
  FileText,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  AlertTriangle,
} from 'lucide-react';

type Step = 'service' | 'datetime' | 'info' | 'questionnaire' | 'confirm';

const services = [
  {
    id: 'wound-care',
    name: 'Wound Care Evaluation',
    description: 'Assessment and treatment plan for diabetic foot ulcers and chronic wounds',
    duration: '45 min',
  },
  {
    id: 'surgical-consult',
    name: 'Surgical Consultation',
    description: 'Evaluation for podiatric surgical procedures',
    duration: '30 min',
  },
  {
    id: 'diabetic-foot',
    name: 'Diabetic Foot Exam',
    description: 'Comprehensive foot examination for diabetic patients',
    duration: '30 min',
  },
  {
    id: 'general',
    name: 'General Podiatry',
    description: 'Heel pain, bunions, ingrown toenails, and other foot conditions',
    duration: '30 min',
  },
];

const providers = [
  { id: 'any', name: 'Any Available Provider' },
  { id: 'anderson', name: 'Dr. Anderson' },
  { id: 'patel', name: 'Dr. Lee' },
];

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM',
];

export default function OnlineBooking() {
  const [step, setStep] = useState<Step>('service');
  const [selectedService, setSelectedService] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('any');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    phone: '',
    email: '',
    address: '',
    payer: '',
    memberId: '',
    groupNumber: '',
    hasReferral: '',
    referringProvider: '',
    chiefComplaint: '',
    duration: '',
    diabetes: '',
    previousPodiatry: '',
    additionalNotes: '',
  });

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const stepOrder: Step[] = ['service', 'datetime', 'info', 'questionnaire', 'confirm'];
  const stepIdx = stepOrder.indexOf(step);

  function next() {
    if (stepIdx < stepOrder.length - 1) setStep(stepOrder[stepIdx + 1]);
  }
  function prev() {
    if (stepIdx > 0) setStep(stepOrder[stepIdx - 1]);
  }

  if (submitted) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <div className="max-w-lg text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Booking Request Submitted!</h2>
          <p className="mt-2 text-sm text-slate-500">
            Your appointment request has been received. Our team will review it and send you a confirmation within 1 business day.
          </p>
          <div className="mx-auto mt-6 max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Service</span>
                <span className="font-medium text-slate-800">
                  {services.find((s) => s.id === selectedService)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date</span>
                <span className="font-medium text-slate-800">{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Time</span>
                <span className="font-medium text-slate-800">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Patient</span>
                <span className="font-medium text-slate-800">
                  {form.firstName} {form.lastName}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-lg bg-blue-50 p-4 text-left">
            <h3 className="text-sm font-semibold text-blue-800">What to Bring</h3>
            <ul className="mt-2 space-y-1 text-sm text-blue-700">
              <li>&bull; Photo ID</li>
              <li>&bull; Insurance card (front and back)</li>
              <li>&bull; Referral paperwork (if applicable)</li>
              <li>&bull; List of current medications</li>
              <li>&bull; Recent lab results or imaging (if available)</li>
            </ul>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4" />
            <span>Arch Health Podiatry — 1234 Medical Pkwy, Austin, TX 78759</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Online Booking</h1>
        <p className="mt-1 text-sm text-slate-500">
          Patient self-scheduling portal preview
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-0">
          {stepOrder.map((s, i) => {
            const isActive = s === step;
            const isDone = i < stepIdx;
            return (
              <div key={s} className="flex items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                    isActive
                      ? 'bg-arch-600 text-white'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                </div>
                {i < stepOrder.length - 1 && (
                  <div className={`mx-1 h-0.5 w-8 sm:w-16 ${i < stepIdx ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
        {step === 'service' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Select a Service</h2>
            <div className="grid gap-3">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => setSelectedService(svc.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selectedService === svc.id
                      ? 'border-arch-500 bg-arch-50 ring-2 ring-arch-500/20'
                      : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-slate-900">{svc.name}</h3>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3 w-3" />
                      {svc.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{svc.description}</p>
                </button>
              ))}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Provider Preference
              </label>
              <select
                value={selectedProvider}
                onChange={(e) => setSelectedProvider(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
              >
                {providers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {step === 'datetime' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Choose Date & Time</h2>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min="2026-03-18"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
              />
            </div>
            {selectedDate && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Available Times
                </label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        selectedTime === t
                          ? 'border-arch-500 bg-arch-50 text-arch-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'info' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Your Information</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="First Name" value={form.firstName} onChange={(v) => update('firstName', v)} />
              <FormField label="Last Name" value={form.lastName} onChange={(v) => update('lastName', v)} />
              <FormField label="Date of Birth" type="date" value={form.dob} onChange={(v) => update('dob', v)} />
              <FormField label="Phone" value={form.phone} onChange={(v) => update('phone', v)} />
              <FormField label="Email" value={form.email} onChange={(v) => update('email', v)} />
              <FormField label="Address" value={form.address} onChange={(v) => update('address', v)} />
            </div>
            <div className="border-t border-slate-100 pt-5">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">Insurance</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Payer</label>
                  <select
                    value={form.payer}
                    onChange={(e) => update('payer', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
                  >
                    <option value="">Select</option>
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
                <FormField label="Member ID" value={form.memberId} onChange={(v) => update('memberId', v)} />
                <FormField label="Group Number" value={form.groupNumber} onChange={(v) => update('groupNumber', v)} />
              </div>
            </div>
            <div className="border-t border-slate-100 pt-5">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">Referral</h3>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Do you have a referral from your doctor?
                </label>
                <div className="flex gap-3">
                  {['Yes', 'No', 'Not sure'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => update('hasReferral', opt)}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                        form.hasReferral === opt
                          ? 'border-arch-500 bg-arch-50 text-arch-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              {form.hasReferral === 'Yes' && (
                <div className="mt-3">
                  <FormField
                    label="Referring Provider Name"
                    value={form.referringProvider}
                    onChange={(v) => update('referringProvider', v)}
                    placeholder="Dr. name"
                  />
                </div>
              )}
              {form.hasReferral === 'No' && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-500" />
                    <p className="text-xs text-amber-700">
                      Some insurance plans require a referral for podiatry visits. Our team will
                      verify your coverage and contact you if a referral is needed before your
                      appointment can be confirmed.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 'questionnaire' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Pre-Visit Questionnaire</h2>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                What brings you in today?
              </label>
              <textarea
                value={form.chiefComplaint}
                onChange={(e) => update('chiefComplaint', e.target.value)}
                rows={3}
                placeholder="Describe your symptoms or reason for visit..."
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                How long have you had this issue?
              </label>
              <select
                value={form.duration}
                onChange={(e) => update('duration', e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none"
              >
                <option value="">Select</option>
                <option>Less than 1 week</option>
                <option>1–4 weeks</option>
                <option>1–3 months</option>
                <option>3–6 months</option>
                <option>More than 6 months</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Do you have diabetes?
              </label>
              <div className="flex gap-3">
                {['Yes — Type 1', 'Yes — Type 2', 'No', 'Not sure'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => update('diabetes', opt)}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                      form.diabetes === opt
                        ? 'border-arch-500 bg-arch-50 text-arch-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Have you seen a podiatrist before?
              </label>
              <div className="flex gap-3">
                {['Yes', 'No'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => update('previousPodiatry', opt)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                      form.previousPodiatry === opt
                        ? 'border-arch-500 bg-arch-50 text-arch-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Anything else you'd like us to know?
              </label>
              <textarea
                value={form.additionalNotes}
                onChange={(e) => update('additionalNotes', e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-arch-500 focus:outline-none focus:ring-2 focus:ring-arch-500/20"
              />
            </div>
          </div>
        )}

        {step === 'confirm' && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold text-slate-900">Confirm Booking</h2>
            <div className="rounded-xl bg-slate-50 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-arch-600" />
                <div>
                  <p className="text-xs text-slate-400">Appointment</p>
                  <p className="text-sm font-medium text-slate-800">
                    {selectedDate} at {selectedTime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-arch-600" />
                <div>
                  <p className="text-xs text-slate-400">Service</p>
                  <p className="text-sm font-medium text-slate-800">
                    {services.find((s) => s.id === selectedService)?.name || '—'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-arch-600" />
                <div>
                  <p className="text-xs text-slate-400">Patient</p>
                  <p className="text-sm font-medium text-slate-800">
                    {form.firstName} {form.lastName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-arch-600" />
                <div>
                  <p className="text-xs text-slate-400">Insurance</p>
                  <p className="text-sm font-medium text-slate-800">
                    {form.payer || 'Not provided'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-arch-600" />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-medium text-slate-800">
                    Arch Health Podiatry — 1234 Medical Pkwy, Austin, TX 78759
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              By submitting this booking request, you agree to our appointment policies. Appointment
              times are subject to confirmation by our scheduling team.
            </p>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4">
          <button
            onClick={prev}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>
          {step === 'confirm' ? (
            <button
              onClick={() => setSubmitted(true)}
              className="rounded-lg bg-emerald-600 px-6 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Submit Booking Request
            </button>
          ) : (
            <button
              onClick={next}
              className="inline-flex items-center gap-1.5 rounded-lg bg-arch-600 px-6 py-2 text-sm font-medium text-white hover:bg-arch-700"
            >
              Next
              <ChevronRight className="h-4 w-4" />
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
