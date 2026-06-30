import Card from '../../../components/ui/Card.jsx';
import useAuth from '../../../hooks/useAuth.js';

export default function AdminProfilePage() {
  const auth = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Admin profile</p>
        <h1 className="text-3xl font-semibold text-slate-900">Your account</h1>
      </div>
      <Card>
        <p className="text-sm uppercase tracking-wider text-slate-500">Name</p>
        <p className="mt-2 text-xl font-semibold text-slate-900">{auth.user?.name ?? 'Admin'}</p>
        <p className="mt-4 text-sm text-slate-600">{auth.user?.email ?? 'admin@brewdistrict.com'}</p>
      </Card>
    </div>
  );
}
