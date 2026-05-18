import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export default function Terms() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO title="Terms of Service" />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <h1 className="font-serif text-4xl md:text-5xl text-zinc-950 mb-12">Terms of Service</h1>
        <div className="prose prose-zinc prose-sm max-w-none text-zinc-600 font-light leading-relaxed space-y-8">
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">1. Acceptance of Terms</h2>
            <p>By accessing and using Clubhouse Apothecary, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, please do not use our services.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">2. Product Information</h2>
            <p>We make every effort to display as accurately as possible the colors and images of our products. However, we cannot guarantee that your computer monitor's display of any color will be accurate. All products are subject to availability.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">3. Pricing and Payments</h2>
            <p>Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service without notice at any time.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">4. Governing Law</h2>
            <p>These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of the United Kingdom.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
