import Card from '../../../components/ui/Card.jsx';
import { menuData as products } from '../../../mocks/products.js';

// Helper function to safely get the price
const getPrice = (product) => {
  if (product.price) {
    return product.price.toFixed(2);
  }
  if (product.reg) {
    return product.reg.toFixed(2);
  }
  return 'N/A';
};

export default function AdminProductsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Admin products</p>
        <h1 className="text-3xl font-semibold text-slate-900">Product catalog</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {products.map(product => (
          <Card key={product.id} className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">{product.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{product.category}</p>
              </div>
              <span className="text-lg font-semibold text-brand-700">${getPrice(product)}</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">{product.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
