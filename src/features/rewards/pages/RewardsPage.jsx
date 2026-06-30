import Card from '../../../components/ui/Card.jsx';

export default function RewardsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Rewards</p>
        <h1 className="text-3xl font-semibold text-slate-900">Your loyalty, beautifully rewarded.</h1>
      </div>
      <Card>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-wider text-slate-500">Current tier</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">Gold</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Redeem points for a complimentary signature espresso or tasting flight.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
