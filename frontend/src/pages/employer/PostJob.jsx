import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/axiosConfig';
import { motion } from 'framer-motion';
import { Briefcase, Building2, MapPin, DollarSign, FileText, CheckCircle2 } from 'lucide-react';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', company: '', location: '', salary: '', type: 'Full-time', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await api.post('/jobs', form);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-heading">Post a New Job</h1>
        <p className="text-sm text-muted mt-1 font-medium">Fill in the details below to publish your job opening.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
        {/* Card Header */}
        <div className="px-6 py-4 border-b border-github-border bg-dark-surface flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-github-blue" />
          <h2 className="text-sm font-bold text-heading">Job Details</h2>
        </div>

        <div className="p-6">
          {success ? (
            <div className="text-center py-14">
              <div className="w-16 h-16 rounded-full bg-github-green/10 border border-github-green/20 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-github-green" />
              </div>
              <h3 className="text-base font-bold text-heading mb-1">Job Published!</h3>
              <p className="text-sm text-muted">Redirecting to your dashboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="alert-error text-sm">{error}</div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label flex items-center gap-2"><Briefcase className="w-3.5 h-3.5 text-github-blue" />Job Title *</label>
                  <input name="title" value={form.title} onChange={handleChange} required
                    className="form-input" placeholder="e.g. Senior React Developer" />
                </div>

                <div>
                  <label className="form-label flex items-center gap-2"><Building2 className="w-3.5 h-3.5 text-github-blue" />Company Name *</label>
                  <input name="company" value={form.company} onChange={handleChange} required
                    className="form-input" placeholder="e.g. Acme Corp" />
                </div>

                <div>
                  <label className="form-label flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-github-blue" />Location *</label>
                  <input name="location" value={form.location} onChange={handleChange} required
                    className="form-input" placeholder="e.g. Remote / New York, NY" />
                </div>

                <div>
                  <label className="form-label flex items-center gap-2"><DollarSign className="w-3.5 h-3.5 text-github-blue" />Salary Range *</label>
                  <input name="salary" value={form.salary} onChange={handleChange} required
                    className="form-input" placeholder="e.g. $80,000 – $120,000" />
                </div>
              </div>

              {/* Job Type */}
              <div>
                <label className="form-label">Job Type *</label>
                <div className="flex flex-wrap gap-2">
                  {JOB_TYPES.map(t => (
                    <button key={t} type="button" onClick={() => setForm({ ...form, type: t })}
                      className={`btn text-xs py-1.5 px-4 ${form.type === t ? 'btn-primary' : 'btn-ghost'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="form-label flex items-center gap-2"><FileText className="w-3.5 h-3.5 text-github-blue" />Job Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} required rows="7"
                  className="form-input resize-none"
                  placeholder="Describe the role, key responsibilities, required qualifications, and what makes this an exciting opportunity..." />
                <p className="mt-2 text-xs text-muted font-medium">{form.description.length} characters</p>
              </div>

              <div className="flex gap-3 pt-2 border-t border-github-border">
                <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-secondary">Cancel</button>
                <button type="submit" disabled={loading} className="btn btn-primary flex-1 disabled:opacity-50">
                  {loading ? 'Publishing...' : 'Publish Job'}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
