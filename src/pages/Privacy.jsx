import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export default function Privacy() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO title="Privacy Policy" />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <h1 className="font-serif text-4xl md:text-5xl text-zinc-950 mb-12">Privacy Policy</h1>
        <div className="prose prose-zinc prose-sm max-w-none text-zinc-600 font-light leading-relaxed space-y-8">
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">1. Information Collection</h2>
            <p>We collect information from you when you register on our site, place an order, or subscribe to our newsletter. The information collected includes your name, email address, mailing address, and phone number.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">2. Information Use</h2>
            <p>Any of the information we collect from you may be used to personalize your experience, improve our website, improve customer service, and process transactions.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">3. Data Protection</h2>
            <p>We implement a variety of security measures to maintain the safety of your personal information. We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
