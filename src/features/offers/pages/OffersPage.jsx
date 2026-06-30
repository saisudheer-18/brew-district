import Card from '../../../components/ui/Card.jsx';

const offers = [
  { title: 'Seasonal roast release', detail: '10% off all case orders through the end of the month.' },
  { title: 'Loyalty launch reward', detail: 'Earn a free signature beverage after 5 purchases.' }
];

export default function OffersPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Offers</p>
        <h1 className="text-3xl font-semibold text-slate-900">Elevated savings for loyal customers.</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {offers.map(offer => (
          <Card key={offer.title}>
            <h2 className="text-xl font-semibold text-slate-900">{offer.title}</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">{offer.detail}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
