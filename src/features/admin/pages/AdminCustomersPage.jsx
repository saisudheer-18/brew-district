import Card from '../../../components/ui/Card.jsx';

const customers = [
  { name: 'Jasper Cole', email: 'customer@brewdistrict.com', orders: 12 },
  { name: 'Mila Stone', email: 'mila.stone@example.com', orders: 5 }
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Admin customers</p>
        <h1 className="text-3xl font-semibold text-slate-900">Customer insights</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {customers.map(customer => (
          <Card key={customer.email}>
            <h2 className="text-xl font-semibold text-slate-900">{customer.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{customer.email}</p>
            <p className="mt-4 text-sm text-slate-600">Orders: {customer.orders}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
