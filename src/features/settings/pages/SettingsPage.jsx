import Card from '../../../components/ui/Card.jsx';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Settings</p>
        <h1 className="text-3xl font-semibold text-slate-900">Account preferences</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
          <p className="mt-3 text-sm text-slate-600">Manage order updates, offers, and loyalty reminders.</p>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Billing</h2>
          <p className="mt-3 text-sm text-slate-600">Securely store payment preferences for faster checkout.</p>
        </Card>
      </div>
    </div>
  );
}
