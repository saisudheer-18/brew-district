export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
        <h1 className="text-3xl font-semibold text-slate-900">Privacy Policy</h1>
        <p className="mt-4 text-slate-600">We value your privacy and are committed to protecting the information you share with Brew District. This page explains how we collect, use, and store data on our website.</p>
        <div className="mt-8 space-y-6 text-slate-700">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Information We Collect</h2>
            <p className="mt-3">We may collect contact details, order preferences, and browsing information to provide a better experience when you use our site.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">How We Use It</h2>
            <p className="mt-3">We use your information to support your orders, communicate offers and updates, and improve our service.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Your Rights</h2>
            <p className="mt-3">You can request access, updates, or removal of your personal data by contacting us at <a href="mailto:privacy@brewdistrict.in" className="text-brand-700 underline">privacy@brewdistrict.in</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
