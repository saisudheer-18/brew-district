import Button from '../../../components/ui/Button.jsx';
import Card from '../../../components/ui/Card.jsx';

const cartItems = [
  { id: 'coffee-espresso', name: 'Velvet Espresso Roast', quantity: 2, price: 7.95 },
  { id: 'coffee-latte', name: 'Brew District Latte', quantity: 1, price: 8.95 }
];

export default function CartPage() {
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const serviceFee = 2.5;
  const total = subtotal + serviceFee;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Cart</p>
        <h1 className="text-3xl font-semibold text-slate-900">Your order summary</h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.8fr_0.8fr]">
        <div className="space-y-4">
          {cartItems.map(item => (
            <Card key={item.id} className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{item.name}</h2>
                <p className="mt-2 text-sm text-slate-600">Quantity: {item.quantity}</p>
              </div>
              <p className="text-lg font-semibold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
            </Card>
          ))}
        </div>
        <Card className="space-y-4 bg-brand-50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Subtotal</span>
            <span className="font-semibold text-slate-900">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Service fee</span>
            <span className="font-semibold text-slate-900">${serviceFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-slate-200 pt-4 flex items-center justify-between text-lg font-semibold text-slate-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Button as="a" href="/checkout">Proceed to checkout</Button>
        </Card>
      </div>
    </div>
  );
}
