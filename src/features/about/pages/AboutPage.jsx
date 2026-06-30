import Card from '../../../components/ui/Card.jsx';

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">About</p>
        <h1 className="text-3xl font-semibold text-slate-900">Brew District is where premium coffee meets hospitality excellence.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Located on KPHB Road No. 6, Kukatpally, Hyderabad, Brew District is built to serve daily commuters, students, and professionals with a premium-affordable café experience.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-slate-900">Our story</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">From boutique cafes to lounge experiences, Brew District builds a unified brand language for premium coffee service with deep local purpose in Hyderabad.</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-slate-900">Our craft</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">We combine specialty roasting, sustainable sourcing, and intentional design to create memorable coffee rituals for KPHB's busy and aspirational community.</p>
        </Card>
      </div>
    </div>
  );
}
