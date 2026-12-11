import { companyId, JsonLd } from "./components/StructuredData";
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ReviewsSection from './components/ReviewsSection';

export const metadata = {
  other: { "business-profile-verification": "KIWo-j1O4haaAXyHSoRt240Fft-7JwA2K2j7gJStDRQ" },
  alternates: { canonical: "https://umovex.com/" },
  robots: { index: true, follow: true, "max-image-preview": "large" as const },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <script dangerouslySetInnerHTML={{ __html: `if (matchMedia('(max-width: 1023px)').matches && !location.hash) {
          history.scrollRestoration = 'manual';
          window.addEventListener('pageshow', function () {
            if (!location.hash) window.scrollTo({top:0,behavior:'instant'});
          });
        }` }} />
      <JsonLd id="schema-website" data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", "@id": "https://umovex.com/#website", url: "https://umovex.com/",
            name: "UMOVEX", alternateName: "U-MOVEX", publisher: { "@id": companyId } },
          { "@type": "WebPage", "@id": "https://umovex.com/#webpage", url: "https://umovex.com/",
            isPartOf: { "@id": "https://umovex.com/#website" }, about: { "@id": companyId },
            primaryImageOfPage: { "@type": "ImageObject", contentUrl: "https://umovex.com/work-gallery/umovex26.webp", width: 960, height: 1280 } },
        ],
      }} />
      <SiteHeader />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <section id="service-areas" aria-labelledby="service-areas-heading" className="border-y border-blue-100 bg-slate-50 px-5 py-8 text-center sm:py-10">
        <h2 id="service-areas-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Proudly Serving Orlando &amp; Surrounding Areas</h2>
        <p className="mx-auto mt-2 max-w-2xl leading-relaxed text-slate-600">Looking for reliable movers near you? UMOVEX provides professional moving services throughout Orlando and nearby communities.</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {[
            ['Downtown Orlando', '/movers-downtown-orlando-fl'],
            ['Winter Park', '/movers-winter-park-fl'],
            ['Dr. Phillips', '/movers-dr-phillips-fl'],
          ].map(([name, href]) => (
            <li key={href}>
              <a href={href} className="inline-flex min-h-11 items-center rounded-full border border-blue-100 bg-white px-4 font-semibold text-blue-700 hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600">{name}</a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
