import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';

/**
 * AppShell wraps authenticated pages with a proper sidebar layout.
 * Public pages (like Home, JobDetails) don't use this.
 */
export default function AppShell({ children }) {
  const { user } = useAuth();

  if (!user) return <div className="min-h-screen bg-dark-base">{children}</div>;

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-dark-base">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-8 min-w-0">
        {children}
      </main>
    </div>
  );
}
