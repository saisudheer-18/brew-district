import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button.jsx';
import { menuData } from '../../../mocks/products.js';
import { FiMinus, FiPlus } from 'react-icons/fi';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = menuData.find(p => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product?.reg ? 'reg' : null);

  if (!product) {
    return <div className="rounded-[1.75rem] border border-slate-200 bg-white p-10 text-center text-rose-600">Product not found.</div>;
  }

  const handleQuantityChange = (amount) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };

  const price = selectedSize === 'large' ? product.large : (product.price || product.reg);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-slate-900 font-display">{product.name}</h1>
        <Button variant="outline" onClick={() => navigate('/products')}>Back to menu</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img src={product.image} alt={product.name} className="w-full h-auto rounded-lg shadow-lg" />
        </div>
        <div className="space-y-6">
          <p className="text-lg text-slate-600">{product.description}</p>
          
          {product.reg && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Size</label>
              <div className="flex gap-2">
                <Button onClick={() => setSelectedSize('reg')} variant={selectedSize === 'reg' ? 'solid' : 'outline'}>Regular</Button>
                <Button onClick={() => setSelectedSize('large')} variant={selectedSize === 'large' ? 'solid' : 'outline'}>Large</Button>
              </div>
            </div>
          )}

          <p className="text-4xl font-bold text-brand-700 font-display">
            ${(price / 100).toFixed(2)}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center border border-slate-300 rounded-full">
              <Button onClick={() => handleQuantityChange(-1)} variant="ghost" size="icon" className="rounded-full">
                <FiMinus />
              </Button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <Button onClick={() => handleQuantityChange(1)} variant="ghost" size="icon" className="rounded-full">
                <FiPlus />
              </Button>
            </div>
            <Button className="flex-grow">Add to Cart</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
