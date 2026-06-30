import Card from '../../../components/ui/Card.jsx';

const stats = [
  { label: 'Monthly revenue', value: '$28.4K' },
  { label: 'New customers', value: '154' },
  { label: 'Orders today', value: '72' },
  { label: 'Active offers', value: '6' }
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Admin</p>
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard overview</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(entry => (
          <Card key={entry.label}>
            <p className="text-sm uppercase tracking-wider text-slate-500">{entry.label}</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{entry.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
