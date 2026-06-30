import Card from '../../../components/ui/Card.jsx';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Admin settings</p>
        <h1 className="text-3xl font-semibold text-slate-900">Management preferences</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Store settings</h2>
          <p className="mt-3 text-sm text-slate-600">Adjust inventory, order workflows, and store operating hours.</p>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Security</h2>
          <p className="mt-3 text-sm text-slate-600">Manage admin access and authentication policies.</p>
        </Card>
      </div>
    </div>
  );
}
