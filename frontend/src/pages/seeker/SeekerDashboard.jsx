import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/axiosConfig';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { FileText, Building2, MapPin, Calendar, Search } from 'lucide-react';
import StatusBadge from '../../components/ui/StatusBadge';
import { PageLoader } from '../../components/ui/Spinner';

function EmptyState() {
  return (
    <div className="card p-14 text-center">
      <div className="w-16 h-16 rounded-2xl bg-dark-surface border border-github-border flex items-center justify-center mx-auto mb-5">
        <FileText className="w-8 h-8 text-muted" />
      </div>
      <h3 className="text-base font-bold text-heading mb-2">No applications yet</h3>
      <p className="text-sm text-muted mb-6 font-medium">Start exploring jobs and apply to positions that match your skills.</p>
      <Link to="/" className="btn btn-primary mx-auto">
        <Search className="w-4 h-4" /> Browse Jobs
      </Link>
    </div>
  );
}

export default function SeekerDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/my')
      .then(r => setApplications(r.data))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total:      applications.length,
    pending:    applications.filter(a => a.status === 'Pending').length,
    shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
    rejected:   applications.filter(a => a.status === 'Rejected').length,
  };

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-heading">My Applications</h1>
        <p className="text-sm text-muted mt-1 font-medium">Track the status of all your job applications</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Applied',  val: stats.total,       color: 'border-github-blue/20   bg-github-blue/5   text-github-blue' },
          { label: 'Pending',        val: stats.pending,     color: 'border-github-yellow/20 bg-github-yellow/5 text-github-yellow' },
          { label: 'Shortlisted',    val: stats.shortlisted, color: 'border-github-green/20  bg-github-green/5  text-github-green' },
          { label: 'Rejected',       val: stats.rejected,    color: 'border-github-red/20    bg-github-red/5    text-github-red' },
        ].map(({ label, val, color }) => (
          <div key={label} className={`stat-card border ${color} rounded-xl`}>
            <p className="text-2xl font-black text-heading">{val}</p>
            <p className="text-xs text-muted font-semibold mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Application List */}
      {applications.length === 0 ? <EmptyState /> : (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-github-border flex items-center justify-between">
            <h2 className="text-sm font-bold text-heading">All Applications</h2>
            <span className="badge badge-blue">{applications.length} total</span>
          </div>
          <div className="divide-y divide-github-border">
            {applications.map((app, i) => (
              <motion.div key={app._id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="flex flex-col sm:flex-row sm:items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors"
              >
                {/* Company logo */}
                <div className="w-10 h-10 rounded-xl bg-dark-base border border-github-border flex items-center justify-center text-base font-black text-github-blue shrink-0">
                  {app.job?.company?.[0]?.toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                  <Link to={`/jobs/${app.job?._id}`}
                    className="text-sm font-bold text-heading hover:text-github-blue transition-colors block truncate">
                    {app.job?.title}
                  </Link>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-muted font-medium">
                    <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" />{app.job?.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{app.job?.location}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Applied {new Date(app.appliedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <StatusBadge status={app.status} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
