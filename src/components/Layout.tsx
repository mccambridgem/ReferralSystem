import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  ClipboardList,
  Phone,
  Globe,
  BarChart3,
  Activity,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/queue', label: 'Referral Queue', icon: ClipboardList },
  { to: '/intake', label: 'Phone Intake', icon: Phone },
  { to: '/booking', label: 'Online Booking', icon: Globe },
  { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 transform bg-arch-950 text-white transition-transform duration-200
          lg:static lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
          <Activity className="h-7 w-7 text-arch-400" />
          <div>
            <div className="text-lg font-bold tracking-tight">Arch Health</div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-arch-400">
              Referral System
            </div>
          </div>
        </div>

        <nav className="mt-6 space-y-1 px-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive || (to === '/queue' && location.pathname.startsWith('/referral'))
                    ? 'bg-arch-800 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-arch-700 text-sm font-semibold">
              JM
            </div>
            <div>
              <div className="text-sm font-medium">Jessica M.</div>
              <div className="text-xs text-slate-400">Referral Coordinator</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              Prototype
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
