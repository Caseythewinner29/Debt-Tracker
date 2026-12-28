import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, History } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'History', path: '/history', icon: History },
];

// Calm, neutral shell: warm off-white background, white cards, one muted
// sage accent, no gradients or glows, and no sign-out (there is no login).
export default function AppLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-800 flex flex-col">
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur border-b border-stone-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#5f7161]/15 flex items-center justify-center text-base" aria-hidden="true">
              🧾
            </div>
            <span className="font-heading text-lg font-semibold tracking-tight">Debt Tracker</span>
          </Link>

          <nav className="flex items-center gap-1">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-[#5f7161]/10 text-[#4f6355]'
                    : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1">
        <Outlet />
      </main>

      <footer className="max-w-5xl w-full mx-auto px-4 sm:px-6 pb-10 pt-4 text-center">
        <p className="text-xs text-stone-400">
          © {new Date().getFullYear()} Casey Goldstein. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
