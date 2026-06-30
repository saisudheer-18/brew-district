import Card from '../../../components/ui/Card.jsx';
import orders from '../../../mocks/orders.js';

export default function AdminOrdersPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Admin orders</p>
        <h1 className="text-3xl font-semibold text-slate-900">Recent order activity</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {orders.map(order => (
          <Card key={order.id}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-wider text-slate-500">Order</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{order.id}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{order.status}</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">Total: ${order.total.toFixed(2)}</p>
            <p className="mt-2 text-sm text-slate-500">{order.date}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
