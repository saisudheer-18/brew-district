import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';

export default function NotFoundPage() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-wider text-brand-700">404</p>
        <h1 className="text-4xl font-semibold text-slate-900">Page not found</h1>
        <p className="max-w-2xl mx-auto text-sm leading-7 text-slate-600">The page you are looking for may have moved or no longer exists. Return to the Brew District homepage to continue browsing.</p>
        <Button as={Link} to="/">Return home</Button>
      </div>
    </div>
  );
}
