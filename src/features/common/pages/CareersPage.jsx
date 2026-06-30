export default function CareersPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
        <h1 className="text-3xl font-semibold text-slate-900">Careers at Brew District</h1>
        <p className="mt-4 max-w-3xl text-slate-600">Join our team and help us deliver premium coffee experiences across every cup. We are looking for passionate people who care about hospitality, quality, and great customer service.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-brand-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Barista & Café Staff</h2>
            <p className="mt-3 text-slate-600">Craft espresso, serve guests, and keep our café feeling warm and welcoming.</p>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-brand-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Operations & Support</h2>
            <p className="mt-3 text-slate-600">Help keep Brew District running smoothly with logistics, purchasing, and customer care.</p>
          </article>
        </div>
        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">Ready to brew something great?</h3>
          <p className="mt-2 text-slate-600">Send your resume and a short note to <a href="mailto:careers@brewdistrict.in" className="text-brand-700 underline">careers@brewdistrict.in</a>.</p>
        </div>
      </div>
    </section>
  );
}
