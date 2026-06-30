import { NavLink } from 'react-router-dom';
import { FiHome, FiBox, FiUsers, FiBarChart2, FiSliders, FiLogOut } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth.js';

const adminLinks = [
  { label: 'Dashboard', path: '/admin', icon: FiHome },
  { label: 'Products', path: '/admin/products', icon: FiBox },
  { label: 'Orders', path: '/admin/orders', icon: FiBarChart2 },
  { label: 'Customers', path: '/admin/customers', icon: FiUsers },
  { label: 'Settings', path: '/admin/settings', icon: FiSliders }
];

export default function Sidebar({ mobile = false }) {
  const auth = useAuth();

  return (
    <aside className={`${mobile ? 'block w-full' : 'hidden lg:block w-72'} min-h-screen shrink-0 border-r border-slate-200 bg-white px-6 py-8`}>
      <div className="mb-12">
        <span className="text-xl font-semibold text-slate-900">Brew District Admin</span>
        <p className="mt-2 text-sm text-slate-500">Premium coffee operations overview.</p>
      </div>
      <nav className="space-y-2">
        {adminLinks.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100'}`
            }
          >
            <Icon className="h-4 w-4" /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-8">
        <button
          onClick={auth.logout}
          className="flex w-full items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <FiLogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </aside>
  );
}
