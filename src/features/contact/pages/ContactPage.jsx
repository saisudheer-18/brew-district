import Button from '../../../components/ui/Button.jsx';
import Input from '../../../components/ui/Input.jsx';

export default function ContactPage() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-wider text-brand-700">Contact</p>
        <h1 className="text-3xl font-semibold text-slate-900">Connect with our hospitality team.</h1>
        <p className="text-base leading-7 text-slate-600">Whether you are ordering for pickup, planning an event, or exploring our coffee shop, Brew District is ready to assist.</p>
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-card">
          <p className="text-sm uppercase tracking-wider text-brand-700">Brew District Flagship</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>KPHB Road No. 6, Kukatpally</p>
            <p>Hyderabad, Telangana 500085</p>
            <p>India</p>
            <p>Phone: +91 98765 43210</p>
            <p>Email: hello@brewdistrict.com</p>
            <p>Website: www.brewdistrict.com</p>
          </div>
        </div>
      </div>
      <form className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-card">
        <label className="block text-sm font-medium text-slate-800">
          Name
          <Input type="text" placeholder="Your name" className="mt-2" />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Email
          <Input type="email" placeholder="hello@example.com" className="mt-2" />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Message
          <textarea className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="How can we help you?" rows="6" />
        </label>
        <Button type="submit">Send message</Button>
      </form>
    </div>
  );
}
