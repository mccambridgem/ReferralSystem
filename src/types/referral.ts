export type ReferralStatus =
  | 'Received'
  | 'In Review'
  | 'Pending Records'
  | 'Ready to Schedule'
  | 'Scheduled'
  | 'Completed'
  | 'Declined'
  | 'No-Show / Cancelled';

export type ReferralChannel = 'Fax' | 'Phone' | 'Online';

export type ServiceType =
  | 'Wound Care'
  | 'Surgical Consult'
  | 'Diabetic Foot Exam'
  | 'General Podiatry';

export interface PatientInfo {
  name: string;
  dob: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  preferredLanguage: string;
  emergencyContact: string;
}

export interface InsuranceInfo {
  payer: string;
  memberId: string;
  groupNumber: string;
  authorizationNumber?: string;
  eligibilityStatus: 'Verified' | 'Pending' | 'Failed' | 'Not Checked';
}

export interface ReferringProvider {
  name: string;
  npi: string;
  practice: string;
  phone: string;
  fax: string;
}

export interface TimelineEvent {
  timestamp: string;
  action: string;
  actor: string;
  details?: string;
}

export interface CommunicationEntry {
  timestamp: string;
  type: 'Phone' | 'Fax' | 'Email' | 'SMS' | 'Portal' | 'Note';
  direction: 'Inbound' | 'Outbound' | 'Internal';
  summary: string;
  actor: string;
}

export interface CompletenessItem {
  label: string;
  complete: boolean;
}

export interface Referral {
  id: string;
  patient: PatientInfo;
  insurance: InsuranceInfo;
  referringProvider: ReferringProvider;
  channel: ReferralChannel;
  serviceType: ServiceType;
  diagnosis: string;
  status: ReferralStatus;
  assignedTo: string;
  receivedDate: string;
  lastUpdated: string;
  completeness: CompletenessItem[];
  timeline: TimelineEvent[];
  communications: CommunicationEntry[];
  documents: { name: string; type: string; date: string }[];
  notes: string;
  appointmentDate?: string;
}
