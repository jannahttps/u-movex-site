import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';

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
      <SiteHeader />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <Footer />
    </main>
  );
}
