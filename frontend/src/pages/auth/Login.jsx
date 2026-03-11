import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, AlertCircle, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const message = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(formData.email, formData.password);
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (email) => {
    setFormData({ email, password: 'password123' });
    setLoading(true);
    setError('');
    try {
      await login(email, 'password123');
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
          <p className="text-muted font-medium">Connect with top companies and find your next role.</p>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
          <h1 className="text-xl font-bold text-heading mb-1">Sign in</h1>
          <p className="text-sm text-muted mb-6">Enter your email and password to access your account.</p>

          {message && (
            <div className="mb-6 p-3 rounded-xl bg-github-blue/10 border border-github-blue/20 text-github-blue text-sm font-medium flex gap-2 items-center">
              <AlertCircle className="w-4 h-4" /> {message}
            </div>
          )}

          {error && (
            <div className="alert-error mb-6">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center justify-between mb-2">
                <label className="form-label mb-0">Password</label>
                <Link to="#" className="text-xs font-bold text-github-blue hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
                <input
                  type="password" name="password" value={formData.password} onChange={handleChange} required
                  className="form-input pl-10" placeholder="••••••••"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full py-3 mt-2">
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium">
            <span className="text-muted">Don't have an account? </span>
            <Link to="/register" className="text-github-blue font-bold hover:underline">Sign up</Link>
          </div>

          {/* Demo Logins */}
          <div className="mt-8 pt-8 border-t border-github-border">
            <p className="text-xs font-bold text-faint uppercase tracking-widest text-center mb-4">Quick Demo Login</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button onClick={() => handleDemoLogin('john@example.com')}
                className="btn btn-secondary text-xs py-2 group">
                <CheckCircle2 className="w-3.5 h-3.5 text-github-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                Seeker Demo
              </button>
              <button onClick={() => handleDemoLogin('employer@techcorp.com')}
                className="btn btn-secondary text-xs py-2 group">
                <CheckCircle2 className="w-3.5 h-3.5 text-github-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                Employer Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
