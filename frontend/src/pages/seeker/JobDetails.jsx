import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../utils/axiosConfig';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import {
  MapPin, DollarSign, Clock, Building2, ArrowLeft,
  CheckCircle2, Upload, X, ExternalLink, Briefcase, Calendar
} from 'lucide-react';
import { PageLoader } from '../../components/ui/Spinner';

const TYPE_CLASSES = {
  'Full-time': 'badge-blue', 'Part-time': 'badge-purple',
  'Contract': 'badge-yellow', 'Freelance': 'badge-teal', 'Internship': 'badge-orange',
};

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [applyError, setApplyError] = useState('');

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(r => setJob(r.data))
      .catch(e => setError(e.response?.data?.message || 'Job not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!resume) { setApplyError('Please attach a resume.'); return; }
    try {
      setApplying(true); setApplyError('');
      const fd = new FormData();
      fd.append('resume', resume);
      fd.append('coverLetter', coverLetter);
      await api.post(`/applications/job/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess(true);
    } catch (e) {
      setApplyError(e.response?.data?.message || 'Failed to apply. Please try again.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <PageLoader />;
  if (error)   return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="card p-10 text-center max-w-sm">
        <p className="text-github-red font-semibold mb-4">{error}</p>
        <button onClick={() => navigate(-1)} className="btn btn-secondary"><ArrowLeft className="w-4 h-4" /> Go Back</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-base pb-16">
      {/* Top breadcrumb bar */}
      <div className="border-b border-github-border bg-dark-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-sm">
          <Link to="/" className="text-muted hover:text-heading transition-colors">Jobs</Link>
          <span className="text-muted">/</span>
          <span className="text-heading font-semibold truncate">{job.title}</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── Left / Main Content ───── */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-7">
              {/* Header */}
              <div className="flex gap-4 items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-dark-surface border border-github-border flex items-center justify-center text-2xl font-black text-github-blue shrink-0">
                  {job.company?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-xl sm:text-2xl font-black text-heading leading-tight mb-1">{job.title}</h1>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="flex items-center gap-1.5 text-muted font-semibold">
                      <Building2 className="w-4 h-4" /> {job.company}
                    </span>
                    <span className={`badge ${TYPE_CLASSES[job.type] || 'badge-blue'}`}>{job.type}</span>
                  </div>
                </div>
              </div>

              {/* Meta Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
                {[
                  { Icon: MapPin,    label: 'Location', val: job.location,    cls: 'text-muted' },
                  { Icon: DollarSign,label: 'Salary',   val: job.salary,      cls: 'text-github-green' },
                  { Icon: Briefcase, label: 'Type',     val: job.type,        cls: 'text-github-blue' },
                  { Icon: Calendar,  label: 'Posted',   val: new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), cls: 'text-muted' },
                ].map(({ Icon, label, val, cls }) => (
                  <div key={label} className="bg-dark-surface rounded-xl p-4 border border-github-border">
                    <p className="text-xs font-bold text-muted uppercase tracking-wider mb-2">{label}</p>
                    <div className={`flex items-center gap-1.5 text-sm font-bold ${cls}`}>
                      <Icon className="w-4 h-4 shrink-0" /> <span className="truncate">{val}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="border-t border-github-border pt-6">
                <h2 className="text-base font-bold text-heading mb-4 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-github-blue" /> Job Description
                </h2>
                <div className="text-sm text-muted leading-relaxed whitespace-pre-line font-medium">{job.description}</div>
              </div>
            </motion.div>
          </div>

          {/* ── Right Sidebar ─────────── */}
          <div className="space-y-4">
            {/* Apply Card */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
              <h3 className="text-sm font-bold text-heading mb-1">Ready to apply?</h3>
              <p className="text-xs text-muted font-medium mb-5">Submit your resume and cover letter to get started.</p>

              {user?.role === 'seeker' ? (
                <button onClick={() => setModal(true)} className="btn btn-primary w-full py-3 text-sm">
                  Apply Now
                </button>
              ) : !user ? (
                <Link to="/login" className="btn btn-primary w-full py-3 text-sm text-center block">
                  Sign in to Apply
                </Link>
              ) : (
                <div className="text-xs text-muted p-3 bg-dark-surface rounded-xl border border-github-border">
                  Only job seekers can apply for positions.
                </div>
              )}
            </motion.div>

            {/* Company Info */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-6">
              <h3 className="text-sm font-bold text-heading mb-4">Company</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-dark-surface border border-github-border flex items-center justify-center font-black text-github-blue">
                  {job.company?.[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">{job.company}</p>
                  <p className="text-xs text-muted">{job.employer?.email}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Apply Modal ─────────────────────────────── */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            className="card w-full max-w-lg shadow-2xl border-github-border"
          >
            <div className="flex items-center justify-between border-b border-github-border px-6 py-4">
              <div>
                <h3 className="font-bold text-heading">Apply for position</h3>
                <p className="text-xs text-muted mt-0.5">{job.title} · {job.company}</p>
              </div>
              <button onClick={() => { setModal(false); setSuccess(false); setApplyError(''); }}
                className="p-1.5 rounded-lg text-muted hover:text-heading hover:bg-white/5 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {success ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-github-green/10 border border-github-green/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-github-green" />
                  </div>
                  <h4 className="text-base font-bold text-heading mb-1">Application Submitted!</h4>
                  <p className="text-sm text-muted">The employer will review your profile and reach out soon.</p>
                  <button onClick={() => { setModal(false); setSuccess(false); }} className="btn btn-secondary mt-6 mx-auto">
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-5">
                  {applyError && (
                    <div className="alert-error"><X className="w-4 h-4 shrink-0" />{applyError}</div>
                  )}

                  <div>
                    <label className="form-label">Resume (PDF, DOC, DOCX) *</label>
                    <label className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-7 cursor-pointer transition-all ${
                      resume ? 'border-github-green/40 bg-github-green/5' : 'border-github-border hover:border-github-blue/40 hover:bg-github-blue/5'
                    }`}>
                      <input type="file" accept=".pdf,.doc,.docx" onChange={e => setResume(e.target.files[0])} className="sr-only" />
                      <Upload className={`w-6 h-6 ${resume ? 'text-github-green' : 'text-muted'}`} />
                      <span className={`text-sm font-semibold ${resume ? 'text-github-green' : 'text-muted'}`}>
                        {resume ? resume.name : 'Click to upload or drag & drop'}
                      </span>
                      <span className="text-xs text-muted">Max 5MB</span>
                    </label>
                  </div>

                  <div>
                    <label className="form-label">Cover Letter <span className="font-normal text-muted">(Optional)</span></label>
                    <textarea rows="4" value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                      className="form-input resize-none"
                      placeholder="Why are you a great fit for this role?" />
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button type="button" onClick={() => setModal(false)} className="btn btn-secondary flex-1">Cancel</button>
                    <button type="submit" disabled={applying} className="btn btn-primary flex-1 disabled:opacity-50">
                      {applying ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
