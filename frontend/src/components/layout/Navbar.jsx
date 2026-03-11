import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Bell, ChevronDown, LogOut, LayoutDashboard, Search, PlusCircle, Users, Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); setDropOpen(false); };

  const navLinks = user?.role === 'seeker'
    ? [{ to: '/', label: 'Browse Jobs', Icon: Search }]
    : user?.role === 'employer'
    ? [{ to: '/', label: 'Browse Jobs', Icon: Search }, { to: '/post-job', label: 'Post Job', Icon: PlusCircle }]
    : user?.role === 'admin'
    ? [{ to: '/', label: 'Browse Jobs', Icon: Search }, { to: '/admin', label: 'Admin Panel', Icon: Shield }]
    : [{ to: '/', label: 'Browse Jobs', Icon: Search }];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="nav-container">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-github-blue flex items-center justify-center">
            <Briefcase className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
          </div>
          <span className="text-base font-bold text-heading hidden sm:block">
            Job<span className="text-github-blue">Portal</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label, Icon }) => (
            <Link key={to} to={to}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isActive(to)
                  ? 'bg-github-blue/10 text-github-blue'
                  : 'text-muted hover:text-heading hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link to="/login" className="btn btn-ghost text-sm hidden sm:flex">Sign in</Link>
              <Link to="/register" className="btn btn-primary text-sm">Get Started</Link>
            </>
          ) : (
            <>
              {/* Dashboard icon */}
              <Link to="/dashboard"
                className={`p-2 rounded-lg transition-colors ${isActive('/dashboard') ? 'text-github-blue bg-github-blue/10' : 'text-muted hover:text-heading hover:bg-white/5'}`}
                title="Dashboard"
              >
                <LayoutDashboard className="w-5 h-5" />
              </Link>

              {/* User Menu */}
              <div className="relative">
                <button onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-github-border"
                >
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1f6feb&color=fff&size=80`}
                    alt={user.name}
                    className="w-7 h-7 rounded-lg"
                  />
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-bold text-heading leading-none">{user.name.split(' ')[0]}</p>
                    <p className="text-xs text-github-blue font-semibold capitalize leading-none mt-0.5">{user.role}</p>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform ${dropOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {dropOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.12 }}
                      className="absolute right-0 mt-2 w-56 card py-1 z-50 shadow-2xl"
                    >
                      <div className="px-4 py-3 border-b border-dark mb-1">
                        <p className="text-sm font-bold text-heading">{user.name}</p>
                        <p className="text-xs text-muted">{user.email}</p>
                      </div>
                      <Link to="/dashboard" onClick={() => setDropOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted hover:text-heading hover:bg-white/5 transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Link>
                      {user.role === 'employer' && (
                        <Link to="/post-job" onClick={() => setDropOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted hover:text-heading hover:bg-white/5 transition-colors">
                          <PlusCircle className="w-4 h-4" /> Post a Job
                        </Link>
                      )}
                      {user.role === 'admin' && (
                        <Link to="/admin" onClick={() => setDropOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted hover:text-heading hover:bg-white/5 transition-colors">
                          <Shield className="w-4 h-4" /> Admin Panel
                        </Link>
                      )}
                      <div className="border-t border-dark my-1" />
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-github-red hover:bg-github-red/10 transition-colors">
                        <LogOut className="w-4 h-4" /> Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg text-muted hover:text-heading hover:bg-white/5">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-dark bg-dark-surface">
            <div className="p-4 space-y-1">
              {navLinks.map(({ to, label, Icon }) => (
                <Link key={to} to={to} onClick={() => setMobileOpen(false)}
                  className={`sidebar-link ${isActive(to) ? 'active' : ''}`}>
                  <Icon className="icon" /> {label}
                </Link>
              ))}
              {user && (
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="sidebar-link">
                  <LayoutDashboard className="icon" /> Dashboard
                </Link>
              )}
              {!user && (
                <div className="pt-3 border-t border-dark flex gap-2">
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="btn btn-secondary flex-1">Sign In</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn btn-primary flex-1">Register</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
