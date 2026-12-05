import Link from "next/link";
import ContactForm from "../components/ContactForm";
import SiteHeader from "../components/SiteHeader";
import { serviceMetadata } from "../components/ServicePhotos";
import { BreadcrumbData } from "../components/StructuredData";

export const metadata = serviceMetadata(
  "/get-a-quote",
  "Get a Free Moving Quote in Orlando, FL | UMOVEX",
  "Get a free moving quote from UMOVEX. Orlando movers at $150/hour for 2 professional movers and a truck. 2-hour minimum. No deposit or hidden fees.",
);

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="[&>header]:bg-white"><SiteHeader dark /></div>
      <BreadcrumbData path="/get-a-quote" name="Get a Free Quote" />
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-5 pb-12 pt-40 text-white lg:pt-36">
        <div className="mx-auto max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-100">
            <Link href="/" className="underline">Home</Link> / Get a Free Quote
          </nav>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Get a Free Quote</h1>
          <p className="mt-4 text-lg">Request your moving estimate online.</p>
          <p className="mt-2 text-slate-200">For a standard local move, two movers and a fully equipped 22-foot truck are $150/hour with a two-hour minimum. No deposit or hidden fees.</p>
          <a href="tel:+14075579119" className="mt-4 inline-block font-semibold underline">Call (407) 557-9119</a>
        </div>
      </section>
      <div className="pb-10"><ContactForm /></div>
    </main>
  );
}
