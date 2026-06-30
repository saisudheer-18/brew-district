import Card from '../../../components/ui/Card.jsx';
import orders from '../../../mocks/orders.js';

export default function OrdersPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Orders</p>
        <h1 className="text-3xl font-semibold text-slate-900">Recent purchases</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {orders.map(order => (
          <Card key={order.id}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Order ID</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{order.id}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{order.status}</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">Total: ${order.total.toFixed(2)}</p>
            <p className="mt-2 text-sm text-slate-500">Date: {order.date}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
