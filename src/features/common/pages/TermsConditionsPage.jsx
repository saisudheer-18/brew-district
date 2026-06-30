export default function TermsConditionsPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card">
        <h1 className="text-3xl font-semibold text-slate-900">Terms & Conditions</h1>
        <p className="mt-4 text-slate-600">These terms outline the conditions for using the Brew District website and services. By browsing and using our platform, you agree to these terms.</p>
        <div className="mt-8 space-y-6 text-slate-700">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Service Access</h2>
            <p className="mt-3">Brew District provides access to the site and commerce features for authorized use only. All content is owned by Brew District.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Ordering</h2>
            <p className="mt-3">Orders placed through the website are subject to availability and acceptance. Prices and delivery terms may change without notice.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Liability</h2>
            <p className="mt-3">Brew District is not responsible for indirect losses, and our liability is limited to the purchase value of products ordered through the site.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
