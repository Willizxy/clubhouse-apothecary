import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

export default function Refunds() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO title="Refund Policy" />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <Breadcrumbs />
        <h1 className="font-serif text-4xl md:text-5xl text-zinc-950 mb-12">Refund Policy</h1>
        <div className="prose prose-zinc prose-sm max-w-none text-zinc-600 font-light leading-relaxed space-y-8">
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">1. Returns</h2>
            <p>Due to the hygiene nature of apothecary goods, we can only accept returns on unopened and unused products within 14 days of delivery. If the product has been opened, we cannot offer a refund or exchange unless the product is faulty.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">2. Refunds</h2>
            <p>Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-zinc-900 mb-4 uppercase tracking-wider">3. Shipping</h2>
            <p>To return your product, you should mail your product to our return address. You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
