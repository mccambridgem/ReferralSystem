import { ReferralChannel } from '../types/referral';
import { FileText, Phone, Globe } from 'lucide-react';

const channelConfig: Record<ReferralChannel, { icon: typeof FileText; bg: string; text: string }> = {
  Fax: { icon: FileText, bg: 'bg-purple-50', text: 'text-purple-700' },
  Phone: { icon: Phone, bg: 'bg-sky-50', text: 'text-sky-700' },
  Online: { icon: Globe, bg: 'bg-teal-50', text: 'text-teal-700' },
};

export default function ChannelBadge({ channel }: { channel: ReferralChannel }) {
  const config = channelConfig[channel];
  const Icon = config.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${config.bg} ${config.text}`}
    >
      <Icon className="h-3 w-3" />
      {channel}
    </span>
  );
}
