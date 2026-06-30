import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';

export default function UnauthorizedPage() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-wider text-brand-700">Unauthorized</p>
        <h1 className="text-4xl font-semibold text-slate-900">Access denied</h1>
        <p className="max-w-2xl mx-auto text-sm leading-7 text-slate-600">You do not have permissions to view this page. Sign in with an admin account or return to the public store.</p>
        <Button as={Link} to="/">Back to store</Button>
      </div>
    </div>
  );
}
