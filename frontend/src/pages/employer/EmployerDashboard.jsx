import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/axiosConfig';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase, Users, PlusCircle, Trash2, ChevronRight,
  MapPin, Clock, Download, Search, ArrowLeft, BarChart2
} from 'lucide-react';
import StatusBadge from '../../components/ui/StatusBadge';
import { PageLoader } from '../../components/ui/Spinner';

function JobRow({ job, onApplicants, onDelete }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors group">
      <div className="w-10 h-10 rounded-xl bg-dark-base border border-github-border flex items-center justify-center text-sm font-black text-github-blue shrink-0">
        {job.company?.[0]?.toUpperCase()}
      </div>

      <div className="flex-1 min-w-0">
        <Link to={`/jobs/${job._id}`} className="text-sm font-bold text-heading hover:text-github-blue transition-colors block truncate">
          {job.title}
        </Link>
        <div className="flex flex-wrap gap-3 mt-1 text-xs text-muted font-medium">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
          <span>Posted {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button onClick={() => onApplicants(job)} className="btn btn-secondary text-xs py-1.5 gap-1.5">
          <Users className="w-3.5 h-3.5" /> Applicants
        </button>
        <button onClick={() => onDelete(job._id)} className="btn btn-danger text-xs py-1.5 px-2.5">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function ApplicantRow({ app, onStatus }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors">
      <img
        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(app.seeker?.name || 'U')}&background=161b22&color=58a6ff&size=80`}
        alt={app.seeker?.name}
        className="w-10 h-10 rounded-xl border border-github-border shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-heading truncate">{app.seeker?.name}</p>
        <p className="text-xs text-muted font-medium mt-0.5">{app.seeker?.email}</p>
        <p className="text-xs text-muted/60 mt-1">
          Applied {new Date(app.appliedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <a href={`http://localhost:5000/uploads/${app.resume}`} target="_blank" rel="noreferrer"
          className="btn btn-ghost text-xs py-1.5 px-3 gap-1.5">
          <Download className="w-3.5 h-3.5" /> Resume
        </a>
        {app.status !== 'Shortlisted' && (
          <button onClick={() => onStatus(app._id, 'Shortlisted')} className="btn btn-success text-xs py-1.5 px-3">Shortlist</button>
        )}
        {app.status !== 'Rejected' && (
          <button onClick={() => onStatus(app._id, 'Rejected')} className="btn btn-danger text-xs py-1.5 px-3">Reject</button>
        )}
        <StatusBadge status={app.status} />
      </div>
    </div>
  );
}

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [view, setView] = useState('jobs'); // 'jobs' | 'applicants'
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const r = await api.get('/jobs/employer/my-jobs');
      setJobs(r.data); setView('jobs');
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchJobs(); }, []);

  const openApplicants = async (job) => {
    setLoading(true);
    try {
      const r = await api.get(`/applications/job/${job._id}/applicants`);
      setApplicants(r.data); setSelectedJob(job); setView('applicants');
    } finally { setLoading(false); }
  };

  const deleteJob = async (id) => {
    if (!confirm('Delete this job permanently?')) return;
    await api.delete(`/jobs/${id}`);
    fetchJobs();
  };

  const updateStatus = async (appId, status) => {
    await api.patch(`/applications/${appId}`, { status });
    openApplicants(selectedJob);
  };

  const stats = [
    { label: 'Total Jobs',     val: jobs.length,                                   color: 'text-github-blue' },
    { label: 'Active',         val: jobs.length,                                   color: 'text-github-green' },
    { label: 'Total Applicants', val: '—',                                         color: 'text-github-purple' },
  ];

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          {view === 'applicants' ? (
            <>
              <button onClick={fetchJobs} className="flex items-center gap-1.5 text-xs text-muted hover:text-heading font-semibold mb-2 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to jobs
              </button>
              <h1 className="text-2xl font-black text-heading">Applicants</h1>
              <p className="text-sm text-muted mt-1 font-medium">
                {selectedJob?.title} · {applicants.length} applicant{applicants.length !== 1 ? 's' : ''}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-black text-heading">Employer Dashboard</h1>
              <p className="text-sm text-muted mt-1 font-medium">Manage job postings and review applicants</p>
            </>
          )}
        </div>
        {view === 'jobs' && (
          <Link to="/post-job" className="btn btn-primary shrink-0">
            <PlusCircle className="w-4 h-4" /> Post a Job
          </Link>
        )}
      </div>

      {/* Stats (only on jobs view) */}
      {view === 'jobs' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {stats.map(({ label, val, color }) => (
            <div key={label} className="stat-card border border-github-border">
              <p className={`text-2xl font-black ${color}`}>{val}</p>
              <p className="text-xs text-muted font-semibold mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Table Card */}
      <AnimatePresence mode="wait">
        <motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card overflow-hidden">
          {/* Table header */}
          <div className="px-5 py-4 border-b border-github-border flex items-center justify-between bg-dark-surface">
            <h2 className="text-sm font-bold text-heading flex items-center gap-2">
              {view === 'jobs' ? <><Briefcase className="w-4 h-4 text-github-blue" /> Job Postings</> : <><Users className="w-4 h-4 text-github-blue" /> Applicant List</>}
            </h2>
            {view === 'jobs' && <span className="badge badge-blue">{jobs.length} jobs</span>}
            {view === 'applicants' && <span className="badge badge-purple">{applicants.length} applicants</span>}
          </div>

          {/* Rows */}
          {view === 'jobs' && (
            jobs.length === 0 ? (
              <div className="py-14 text-center">
                <Briefcase className="w-10 h-10 text-muted mx-auto mb-3" />
                <p className="text-sm text-muted font-medium mb-5">No jobs posted yet.</p>
                <Link to="/post-job" className="btn btn-primary mx-auto">Post Your First Job</Link>
              </div>
            ) : (
              <div className="divide-y divide-github-border">
                {jobs.map((job) => <JobRow key={job._id} job={job} onApplicants={openApplicants} onDelete={deleteJob} />)}
              </div>
            )
          )}

          {view === 'applicants' && (
            applicants.length === 0 ? (
              <div className="py-14 text-center">
                <Search className="w-10 h-10 text-muted mx-auto mb-3" />
                <p className="text-sm text-muted font-medium">No applicants yet for this job.</p>
              </div>
            ) : (
              <div className="divide-y divide-github-border">
                {applicants.map((app) => <ApplicantRow key={app._id} app={app} onStatus={updateStatus} />)}
              </div>
            )
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
