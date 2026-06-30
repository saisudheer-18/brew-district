import Card from '../../../components/ui/Card.jsx';
import useAuth from '../../../hooks/useAuth.js';

export default function ProfilePage() {
  const auth = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Profile</p>
        <h1 className="text-3xl font-semibold text-slate-900">Your Brew District account</h1>
      </div>
      <Card className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-wider text-slate-500">Name</p>
          <p className="mt-2 text-xl font-semibold text-slate-900">{auth.user?.name ?? 'Valued customer'}</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wider text-slate-500">Email</p>
          <p className="mt-2 text-xl font-semibold text-slate-900">{auth.user?.email ?? 'Not signed in'}</p>
        </div>
      </Card>
    </div>
  );
}
