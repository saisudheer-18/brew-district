import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/navigation/Sidebar.jsx';

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-brand-700">Admin</p>
            <h1 className="text-xl font-semibold text-slate-900">Operations center</h1>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
            aria-label="Open admin navigation"
          >
            <FiMenu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="lg:flex lg:min-h-screen">
        <Sidebar />
        <div className="flex-1 p-6 lg:px-10">
          <Outlet />
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 p-4 lg:hidden">
          <div className="mx-auto h-full max-w-sm overflow-auto rounded-[2rem] bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-brand-700">Admin</p>
                <h2 className="text-xl font-semibold text-slate-900">Manage Brew District</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
                aria-label="Close admin navigation"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>
            <Sidebar mobile />
          </div>
        </div>
      )}
    </div>
  );
}
