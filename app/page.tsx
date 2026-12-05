import { companyId, JsonLd } from "./components/StructuredData";
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ReviewsSection from './components/ReviewsSection';

export const metadata = {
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
    </main>
  );
}
