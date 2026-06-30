import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { FiPlus } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover"
        />
      </Link>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-slate-800 truncate">{product.name}</h3>
        <p className="text-sm text-slate-500 mt-1 h-10">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="font-semibold text-brand-700 text-lg">
            {product.price ? `$${(product.price / 100).toFixed(2)}` : `$${(product.reg / 100).toFixed(2)}`}
          </p>
          <Button size="sm" className="flex items-center gap-2">
            <FiPlus />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
