import Card from '../../../components/ui/Card.jsx';

export default function WishlistPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Favorites</p>
        <h1 className="text-3xl font-semibold text-slate-900">Coffee picks saved for later.</h1>
      </div>
      <Card className="rounded-[2rem] p-8 text-center">
        <p className="text-slate-600">Your wishlist is empty. Browse the menu to add signature items to your favorites.</p>
      </Card>
    </div>
  );
}
