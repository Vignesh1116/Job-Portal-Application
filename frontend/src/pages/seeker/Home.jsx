import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../../utils/axiosConfig';
import { motion } from 'framer-motion';
import {
  Search, MapPin, SlidersHorizontal, Briefcase,
  TrendingUp, Building2, X, ChevronDown
} from 'lucide-react';
import JobCard from '../../components/ui/JobCard';
import { PageLoader } from '../../components/ui/Spinner';
import Footer from '../../components/layout/Footer';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];

const CATEGORIES = [
  'Technology', 'Design', 'Marketing', 'Finance', 'Engineering', 'Startup', 'Tamil Nadu', 'Remote'
];

const STATS = [
  { value: '500+', label: 'Companies Hiring', Icon: Building2 },
  { value: '2K+',  label: 'Jobs Listed',      Icon: Briefcase },
  { value: '98%',  label: 'Placement Rate',   Icon: TrendingUp },
];

function SkeletonCard() {
  return (
    <div className="card p-5 animate-pulse">
      <div className="flex gap-4">
        <div className="w-12 h-12 skeleton rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="h-4 skeleton rounded-lg w-2/3" />
          <div className="h-3 skeleton rounded-lg w-1/3" />
          <div className="flex gap-3 mt-3">
            <div className="h-3 skeleton rounded-lg w-16" />
            <div className="h-3 skeleton rounded-lg w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const [title, setTitle] = useState(searchParams.get('title') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [showFilters, setShowFilters] = useState(false);

  const fetchJobs = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      const q = new URLSearchParams();
      if (params.title)    q.set('title', params.title);
      if (params.location) q.set('location', params.location);
      if (params.type)     q.set('type', params.type);
      const res = await api.get(`/jobs?${q}`);
      setJobs(res.data);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchJobs({ title, location, type }); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs({ title, location, type });
    setSearchParams({ title, location, ...(type ? { type } : {}) });
  };

  const clearFilters = () => {
    setTitle(''); setLocation(''); setType('');
    fetchJobs({});
    setSearchParams({});
  };

  const hasFilters = title || location || type;

  return (
    <div className="min-h-screen bg-dark-base flex flex-col">
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative pt-16 pb-14 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0d1117 0%, #161b22 40%, #0d1117 100%)' }}>
        {/* Grid background */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(88,166,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(88,166,255,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-wider"
            style={{ background: 'rgba(88,166,255,0.08)', border: '1px solid rgba(88,166,255,0.2)', color: '#58a6ff' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-github-blue animate-pulse" />
            Actively hiring · 2,000+ open roles
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-5 text-heading"
          >
            Find a job you'll{' '}
            <span className="gradient-text">actually love</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-muted font-medium max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Browse thousands of curated job listings. Apply in seconds. Get hired by the world's best companies.
          </motion.p>

          {/* Search Bar */}
          <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            onSubmit={handleSearch}
            className="search-bar flex flex-col sm:flex-row items-stretch sm:items-center gap-0 max-w-3xl mx-auto overflow-hidden"
          >
            <div className="flex-1 flex items-center gap-3 px-5 py-1">
              <Search className="w-5 h-5 text-muted shrink-0" />
              <input type="text" placeholder="Job title or keyword..."
                value={title} onChange={(e) => setTitle(e.target.value)}
                className="flex-1 bg-transparent text-heading placeholder-github-muted text-sm font-medium outline-none py-3"
              />
            </div>
            <div className="w-px bg-github-border hidden sm:block self-stretch my-3" />
            <div className="flex-1 flex items-center gap-3 px-5 py-1">
              <MapPin className="w-5 h-5 text-muted shrink-0" />
              <input type="text" placeholder="Location (Remote, City...)"
                value={location} onChange={(e) => setLocation(e.target.value)}
                className="flex-1 bg-transparent text-heading placeholder-github-muted text-sm font-medium outline-none py-3"
              />
            </div>
            <button type="submit" className="btn btn-primary m-2 rounded-xl px-7 shrink-0">
              Search Jobs
            </button>
          </motion.form>

          {/* Category chips */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 mt-6"
          >
            {CATEGORIES.map((cat) => (
              <button key={cat} type="button"
                onClick={() => { setTitle(cat); fetchJobs({ title: cat, location, type }); }}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid #21262d', color: '#8b949e' }}
                onMouseEnter={e => e.currentTarget.style.color = '#c9d1d9'}
                onMouseLeave={e => e.currentTarget.style.color = '#8b949e'}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────── */}
      <section className="border-y border-github-border bg-dark-surface">
        <div className="max-w-screen-xl mx-auto px-6 py-5">
          <div className="flex flex-wrap justify-center sm:justify-start gap-8">
            {STATS.map(({ Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-github-blue/10 border border-github-blue/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-github-blue" />
                </div>
                <div>
                  <p className="text-base font-black text-heading leading-none">{value}</p>
                  <p className="text-xs text-muted font-medium mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Job Listings ──────────────────────────────────── */}
      <section className="flex-1 max-w-screen-xl mx-auto w-full px-4 sm:px-6 py-10">
        {/* Listing Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="section-heading">
              {loading ? 'Loading jobs...' : `${jobs.length} job${jobs.length !== 1 ? 's' : ''} found`}
            </h2>
            {hasFilters && !loading && (
              <p className="text-sm text-muted mt-1 font-medium">
                Filtered results · <button onClick={clearFilters} className="text-github-blue hover:underline">Clear filters</button>
              </p>
            )}
          </div>

          {/* Type Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => { setType(''); fetchJobs({ title, location, type: '' }); }}
              className={`btn text-xs py-1.5 px-3 ${!type ? 'btn-primary' : 'btn-ghost'}`}>
              All
            </button>
            {JOB_TYPES.map((t) => (
              <button key={t}
                onClick={() => { setType(t); fetchJobs({ title, location, type: t }); }}
                className={`btn text-xs py-1.5 px-3 ${type === t ? 'btn-primary' : 'btn-ghost'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : jobs.length === 0 ? (
          <div className="card p-14 text-center">
            <div className="w-16 h-16 rounded-2xl bg-dark-surface border border-github-border flex items-center justify-center mx-auto mb-5">
              <Search className="w-8 h-8 text-muted" />
            </div>
            <h3 className="text-base font-bold text-heading mb-2">No jobs found</h3>
            <p className="text-sm text-muted font-medium mb-6">Try a different keyword or location.</p>
            <button onClick={clearFilters} className="btn btn-secondary mx-auto">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {jobs.map((job, i) => (
              <motion.div key={job._id}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
              >
                <JobCard job={job} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
