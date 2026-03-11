import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Briefcase, Search, AlertCircle, ArrowRight, Check } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'seeker' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const setRole = (role) => setFormData({ ...formData, role });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-base flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Brand */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-xl bg-github-blue flex items-center justify-center shadow-lg">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-heading">Job<span className="text-github-blue">Portal</span></span>
          </Link>
          <p className="text-muted font-medium">Join thousands of professionals finding great roles.</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
          <h1 className="text-xl font-bold text-heading mb-1">Create Account</h1>
          <p className="text-sm text-muted mb-6">Connect with top companies and grow your career.</p>

          {error && (
            <div className="alert-error mb-6">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="form-label">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button" onClick={() => setRole('seeker')}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-sm font-bold transition-all ${
                    formData.role === 'seeker' ? 'border-github-blue bg-github-blue/10 text-github-blue' : 'border-github-border text-muted hover:border-muted hover:bg-white/5'
                  }`}
                >
                  <Search className="w-4 h-4" /> Seeker
                </button>
                <button
                  type="button" onClick={() => setRole('employer')}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-sm font-bold transition-all ${
                    formData.role === 'employer' ? 'border-github-blue bg-github-blue/10 text-github-blue' : 'border-github-border text-muted hover:border-muted hover:bg-white/5'
                  }`}
                >
                  <Briefcase className="w-4 h-4" /> Employer
                </button>
              </div>
            </div>

            <div>
              <label className="form-label">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
                <input
                  type="text" name="name" value={formData.name} onChange={handleChange} required
                  className="form-input pl-10" placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="form-label">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
                <input
                  type="email" name="email" value={formData.email} onChange={handleChange} required
                  className="form-input pl-10" placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
                <input
                  type="password" name="password" value={formData.password} onChange={handleChange} required minLength="6"
                  className="form-input pl-10" placeholder="••••••••"
                />
              </div>
              <p className="mt-2 text-xs text-faint ml-1">Must be at least 6 characters.</p>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 mt-2">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium">
            <span className="text-muted">Already have an account? </span>
            <Link to="/login" className="text-github-blue font-bold hover:underline">Sign in</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
