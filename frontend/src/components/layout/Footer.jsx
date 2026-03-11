import { Link } from 'react-router-dom';
import { Briefcase, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer mt-auto">
      <div className="max-w-screen-2xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-github-blue flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-heading">Job<span className="text-github-blue">Portal</span></span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm font-medium text-muted">
            <Link to="/" className="hover:text-heading transition-colors">Browse Jobs</Link>
            <Link to="/register" className="hover:text-heading transition-colors">Register</Link>
            <Link to="/login" className="hover:text-heading transition-colors">Login</Link>
          </nav>

          {/* Copyright */}
          <p className="text-xs text-muted flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-github-red" fill="currentColor" /> by JobPortal &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
