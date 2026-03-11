import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Building2, ArrowRight, Bookmark } from 'lucide-react';

const TYPE_CLASSES = {
  'Full-time':  'badge-blue',
  'Part-time':  'badge-purple',
  'Contract':   'badge-yellow',
  'Freelance':  'badge-teal',
  'Internship': 'badge-orange',
};

export default function JobCard({ job, compact = false }) {
  const avatar = job.company
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=161b22&color=58a6ff&size=80&bold=true&length=2`
    : null;

  const postedDate = new Date(job.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric'
  });

  return (
    <div className={`card card-hover transition-all duration-200 relative group ${compact ? 'p-4' : 'p-5'}`}>
      {/* Top stripe on hover */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-github-blue to-github-purple opacity-0 group-hover:opacity-100 transition-opacity rounded-t-xl" />

      <div className="flex gap-4 items-start">
        {/* Company Logo */}
        <div className={`shrink-0 rounded-xl border border-github-border bg-github-surface flex items-center justify-center overflow-hidden ${compact ? 'w-10 h-10' : 'w-12 h-12'}`}>
          {avatar ? (
            <img src={avatar} alt={job.company} className="w-full h-full object-cover" />
          ) : (
            <Building2 className="w-5 h-5 text-muted" />
          )}
        </div>

        {/* Job Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="min-w-0">
              <Link to={`/jobs/${job._id}`}
                className={`font-bold text-heading hover:text-github-blue transition-colors block truncate leading-tight ${compact ? 'text-sm' : 'text-base'}`}
              >
                {job.title}
              </Link>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-muted shrink-0" />
                <span className="text-sm text-muted font-medium truncate">{job.company}</span>
              </div>
            </div>
            <span className={`badge ${TYPE_CLASSES[job.type] || 'badge-blue'} shrink-0`}>
              {job.type}
            </span>
          </div>

          {/* Meta info */}
          <div className={`flex flex-wrap gap-x-4 gap-y-1.5 ${compact ? 'mt-2' : 'mt-3'}`}>
            <span className="flex items-center gap-1.5 text-xs text-muted font-medium">
              <MapPin className="w-3.5 h-3.5 text-muted/60" /> {job.location}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-github-green font-semibold">
              <DollarSign className="w-3.5 h-3.5" /> {job.salary}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted font-medium">
              <Clock className="w-3.5 h-3.5 text-muted/60" /> {postedDate}
            </span>
          </div>

          {/* Description preview */}
          {!compact && (
            <p className="text-xs text-muted mt-3 line-clamp-2 leading-relaxed">
              {job.description}
            </p>
          )}

          {/* Tags */}
          {!compact && job.tags && job.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {job.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-github-surface border border-github-border text-muted">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className={`flex items-center justify-end mt-4 pt-4 border-t border-github-border/50 opacity-0 group-hover:opacity-100 transition-opacity`}>
        <Link to={`/jobs/${job._id}`}
          className="flex items-center gap-1.5 text-xs font-bold text-github-blue hover:text-github-blue/80 transition-colors"
        >
          View Details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
