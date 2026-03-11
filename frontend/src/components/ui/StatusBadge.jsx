import { Clock, CheckCircle2, XCircle } from 'lucide-react';

const CONFIG = {
  Pending:     { cls: 'badge-yellow',  Icon: Clock,         label: 'Pending' },
  Shortlisted: { cls: 'badge-green',   Icon: CheckCircle2,  label: 'Shortlisted' },
  Rejected:    { cls: 'badge-red',     Icon: XCircle,       label: 'Rejected' },
};

export default function StatusBadge({ status }) {
  const cfg = CONFIG[status] || CONFIG.Pending;
  return (
    <span className={`badge ${cfg.cls}`}>
      <cfg.Icon className="w-3.5 h-3.5" /> {cfg.label}
    </span>
  );
}
