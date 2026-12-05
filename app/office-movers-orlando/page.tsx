import { OrlandoService, BreadcrumbData } from "../components/StructuredData";
import { CrewPortrait, WorkPhotos, serviceMetadata } from '../components/ServicePhotos';
import ReviewsSection from '../components/ReviewsSection';
import ContactForm from '../components/ContactForm';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import MovingOffer from '../components/MovingOffer';
import offerStyles from '../components/MovingOffer.module.css';

export const metadata = serviceMetadata(
  '/office-movers-orlando',
  'Office Movers Orlando, FL | UMOVEX Moving Company',
  'Need office movers in Orlando, FL? UMOVEX helps with office relocation, desks, equipment, packing, loading, and organized moving support for businesses across Orlando and Central Florida.',
);

const officeHighlights = [
  'Office relocation in Orlando',
  'Desks, chairs, and workstations',
  'Packing and moving support',
  'Loading and unloading service',
  'Organized scheduling',
  'Fast quotes and flexible timing',
];

const officeBenefits = [
  {
    title: 'Planned office relocation',
    text: 'We help businesses stay organized with practical planning, clear communication, and careful handling during office moves.',
  },
  {
    title: 'Furniture and equipment handling',
    text: 'Desks, chairs, office furniture, boxes, and general business items are moved with attention and care.',
  },
  {
    title: 'Flexible scheduling',
    text: 'We work with your timing to help reduce disruption and keep your office move as smooth as possible.',
  },
];

const serviceAreas = [
  'Orlando',
  'Winter Park',
  'Kissimmee',
  'Lake Nona',
  'Altamonte Springs',
  'Oviedo',
  'Apopka',
  'Central Florida',
];

export default function OfficeMoversOrlandoPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <BreadcrumbData path="/office-movers-orlando" name="Office Movers in Orlando, FL" />
      <OrlandoService path="/office-movers-orlando" name="Office Movers in Orlando, FL" />
      <div className="[&>header]:bg-white"><SiteHeader dark /></div>

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-4 pb-16 pt-40 text-white sm:px-6 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-blue-400 blur-3xl"></div>
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-400 blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-blue-600 blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="grid items-center gap-x-12 gap-y-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-3 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-100 backdrop-blur-sm sm:text-sm">
                UMOVEX Office Moving
              </p>

              <h1 className="mb-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Office Movers in Orlando, FL You Can Trust
              </h1>

              <p className="mb-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
                Looking for reliable office movers in Orlando? UMOVEX helps with
                office relocation, furniture moving, packing, loading, unloading,
                and organized moving support for businesses across Central Florida.
              </p>

              <p className="mb-6 leading-relaxed text-white/80">
                Business moves often require scheduling, coordination, and
                careful handling of workspaces, furniture, and office items. We
                help keep that process simple and manageable.
              </p>
            </div>
            <CrewPortrait />
            <div className="lg:col-start-1">
              <div className="mb-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
                  Office moving specialists
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
                  5-star client reviews
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
                  Flexible scheduling
                </span>
              </div>

              <div className="my-6 w-full max-w-[412px]">
                <p className="mb-3 text-sm leading-relaxed text-blue-100">Standard moving rate for two movers and a truck. Tell us about your workstations, equipment and access so we can estimate your office move.</p>
                <div className={offerStyles.offer}>
                  <MovingOffer />
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+14075579119"
                  className="rounded-xl bg-blue-500 px-6 py-4 text-center font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-600"
                >
                  Call Now
                </a>

                <a
                  href="#quote"
                  className="rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-center font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  Request a Move
                </a>
              </div>
            </div>


          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Office Moving Services
            </p>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Professional Office Moving Services in Orlando
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Whether you are relocating a small office, studio, or business
              workspace, UMOVEX provides organized office moving services with
              careful handling and efficient support.
            </p>
          </header>

          <div className="grid gap-8 md:grid-cols-3">
            {officeBenefits.map((item, index) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <span className="text-xl">
                    {index === 0 ? '📋' : index === 1 ? '💼' : '🕒'}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-gray-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
              <div className="mb-5 flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl text-yellow-400">
                    ★
                  </span>
                ))}
              </div>

              <h2 className="mb-4 text-2xl font-bold text-white">
                Office Moves Need Clear Organization
              </h2>



              <div className="grid gap-3 sm:grid-cols-2">
                {officeHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white/90"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          <WorkPhotos photos={['truck', 'lift', 'blanket']} />
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Why Choose UMOVEX
            </p>
            <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl">
              Why Businesses Choose Our Office Movers in Orlando
            </h2>

            <div className="space-y-4 text-gray-600">
              <p>
                Office relocation usually needs more coordination than a regular
                move because timing, layout, and business continuity matter.
              </p>
              <p>
                Our team helps businesses move furniture, workstations, boxes,
                and office items in a more organized way, with practical support
                and responsive communication.
              </p>
              <p>
                If you are comparing office movers in Orlando, UMOVEX offers
                dependable service designed to make business moving feel more
                structured and less stressful.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Need office moving help?
              </h3>
              <p className="mb-4 leading-relaxed text-gray-600">
                Call us or request an estimate online to get started with your
                Orlando office move.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+14075579119"
                  className="rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
                >
                  +1 (407) 557-9119
                </a>
                <Link
                  href="/get-a-quote"
                  className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-center font-semibold text-gray-800 transition hover:bg-gray-50"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl sm:p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Areas We Serve
            </p>
            <h2 className="mb-5 text-3xl font-bold sm:text-4xl">
              Orlando and Central Florida
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              {serviceAreas.map((area) => (
                <div
                  key={area}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/90"
                >
                  {area}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
              <div className="mb-2 flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
                <span className="text-sm font-medium text-white/80">
                  Trusted office moving support
                </span>
              </div>

              <h3 className="mb-2 text-lg font-semibold">
                Need a smoother office relocation?
              </h3>
              <p className="mb-4 leading-relaxed text-white/75">
                We help businesses move with practical planning, organized
                service, and careful handling across Orlando.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+14075579119"
                  className="rounded-xl bg-blue-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-600"
                >
                  Call Now
                </a>
                <Link
                  href="/local-movers-orlando"
                  className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-center font-semibold text-white transition hover:bg-white/15"
                >
                  View Local Movers Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ReviewsSection />
      <div className="bg-slate-50 py-10"><ContactForm /></div>
    </main>
  );
}
