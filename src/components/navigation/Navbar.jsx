import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiShoppingBag, FiLogIn, FiMenu, FiX } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth.js';

const mainLinks = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Offers', path: '/offers' },
  { label: 'Rewards', path: '/rewards' }
];

export default function Navbar() {
  const auth = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-soft">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="inline-flex items-center gap-2 sm:gap-3 font-display text-base font-semibold tracking-tight text-slate-900 flex-shrink-0"
        >
          <img
            src="/images/Main Logo.png"
            alt="Brew District logo"
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-3xl object-contain shadow-lg shadow-brand-900/20"
          />
          <div className="hidden sm:block leading-tight">
            <p className="text-base font-semibold text-slate-900">Brew District</p>
            <p className="text-xs sm:text-sm text-brand-600 truncate">Your daily brew, your district.</p>
          </div>
        </NavLink>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50 lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
        >
          <FiMenu className="h-5 w-5" />
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {mainLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-brand-700' : 'text-slate-600 hover:text-slate-900'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {auth.isAuthenticated && auth.role === 'admin' && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-brand-700' : 'text-slate-600 hover:text-slate-900'}`
              }
            >
              Admin
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            <FiShoppingBag className="h-4 w-4" /> Cart
          </NavLink>
          <NavLink
            to={auth.isAuthenticated ? '/profile' : '/login'}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-600/15 transition hover:bg-brand-700"
          >
            <FiLogIn className="h-4 w-4" /> {auth.isAuthenticated ? 'Profile' : 'Login'}
          </NavLink>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 overflow-auto bg-white px-6 py-6 lg:hidden">
          <div className="flex items-center justify-between">
            <NavLink to="/" className="font-display text-2xl font-semibold tracking-tight text-slate-900">
              Brew District
            </NavLink>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-8 space-y-2">
            {mainLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {link.label}
              </NavLink>
            ))}
            {auth.isAuthenticated && auth.role === 'admin' && (
              <NavLink
                to="/admin"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Admin
              </NavLink>
            )}
          </div>
          <div className="mt-8 space-y-3">
            <NavLink
              to="/cart"
              onClick={() => setOpen(false)}
              className="block rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
              Cart
            </NavLink>
            <NavLink
              to={auth.isAuthenticated ? '/profile' : '/login'}
              onClick={() => setOpen(false)}
              className="block rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/15 transition hover:bg-brand-700"
            >
              {auth.isAuthenticated ? 'Profile' : 'Login'}
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
