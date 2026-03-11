import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Search, Briefcase, FileText,
  PlusCircle, Users, Shield, Settings, LogOut, ChevronRight
} from 'lucide-react';

const seekerLinks = [
  { to: '/dashboard',       label: 'My Applications', Icon: FileText },
  { to: '/',                label: 'Browse Jobs',      Icon: Search },
];

const employerLinks = [
  { to: '/dashboard',       label: 'Dashboard',        Icon: LayoutDashboard },
  { to: '/post-job',        label: 'Post a Job',        Icon: PlusCircle },
  { to: '/',                label: 'Browse Jobs',       Icon: Search },
];

const adminLinks = [
  { to: '/admin',           label: 'Admin Overview',   Icon: Shield },
  { to: '/admin/users',     label: 'Manage Users',     Icon: Users },
  { to: '/admin/jobs',      label: 'Manage Jobs',      Icon: Briefcase },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links =
    user?.role === 'seeker'   ? seekerLinks   :
    user?.role === 'employer' ? employerLinks :
    user?.role === 'admin'    ? adminLinks    : [];

  return (
    <aside className="sidebar w-64 shrink-0 flex flex-col">
      {/* User Profile */}
      <div className="p-4 border-b border-dark">
        <div className="flex items-center gap-3">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'U')}&background=1f6feb&color=fff&size=80`}
            alt={user?.name}
            className="w-10 h-10 rounded-xl border border-github-border"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-heading truncate">{user?.name}</p>
            <span className={`badge text-xs mt-0.5 ${
              user?.role === 'employer' ? 'badge-blue' :
              user?.role === 'admin'    ? 'badge-purple' : 'badge-green'
            }`}>
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="p-3 flex-1 overflow-y-auto">
        <p className="text-xs font-bold text-faint uppercase tracking-widest px-4 mb-3 mt-1">Navigation</p>
        <ul className="space-y-1">
          {links.map(({ to, label, Icon }) => (
            <li key={to + label}>
              <NavLink to={to} end
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''} group`
                }
              >
                <Icon className="icon" />
                <span className="flex-1">{label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-60 transition-opacity" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sign Out */}
      <div className="p-3 border-t border-dark">
        <button
          onClick={() => { logout(); navigate('/login'); }}
          className="sidebar-link w-full text-github-red hover:bg-github-red/10 hover:text-github-red"
        >
          <LogOut className="icon" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
