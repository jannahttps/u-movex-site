'use client';

import Link from 'next/link';
import { Banknote, CreditCard, Smartphone } from 'lucide-react';
import ContactForm from './ContactForm';
import VideoCarousel from './VideoCarousel';

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat pb-20 pt-36 sm:pt-40 lg:pb-10"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.48), rgba(0, 0, 0, 0.48)), url("/umovex-hero.jpg")`,
      }}
    >
      <div className="flex min-h-[calc(100vh-96px)] items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-3">

            {/* LEFT */}
            <div className="order-1 text-center lg:col-span-1 lg:text-left lg:self-start lg:pt-6">
              
              <div className="mb-4 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
                UMOVEX LICENSED LOCAL MOVING
              </div>

              <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:mb-6 sm:text-5xl lg:text-4xl">
                Movers in Orlando, FL
                <br />
                <span className="text-blue-400">You Can Trust</span>
              </h1>

              <p className="mb-6 text-base leading-relaxed text-white/90 sm:mb-8 lg:text-sm">
                Reliable local movers in Orlando for apartments, homes, and offices.
                UMOVEX offers packing, loading, unloading, and full-service local
                moving designed to make your relocation easier.
              </p>

              <section id="pricing" aria-label="Moving rates" className="mb-4 scroll-mt-40 rounded-2xl border border-white/15 bg-black/30 p-4 text-white backdrop-blur-md">
                <p><strong className="text-4xl font-bold">$150</strong><span className="ml-2 text-sm">per hour</span></p>
                <p className="mt-1 font-semibold">2-hour minimum</p>
                <p className="mt-1 text-sm text-white/90">Fixed hourly rate. No hidden fees.</p>
                <ul aria-label="Accepted payment methods" className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-2 border-t border-white/15 pt-3 text-xs lg:justify-start">
                  <li className="flex items-center gap-1"><Banknote size={16} aria-hidden="true" /> Cash</li>
                  <li className="flex items-center gap-1"><Smartphone size={16} aria-hidden="true" /> Zelle</li>
                  <li className="flex items-center gap-1"><CreditCard size={16} aria-hidden="true" /> Credit cards</li>
                </ul>
              </section>

              <nav aria-label="Moving services" className="grid auto-rows-fr grid-cols-2 gap-2">
                {[
                  { href: '/local-movers-orlando', label: 'Local moves' },
                  { href: '/office-movers-orlando', label: 'Office moving' },
                  { href: '/packing-services-orlando', label: 'Packing & unpacking' },
                  { href: '/apartment-movers-orlando', label: 'Apartment moving' },
                ].map(({ href, label }) => (
                  <Link key={href} href={href} className="grid min-h-11 place-items-center rounded-xl border border-white/15 bg-black/30 px-2 py-2 text-sm font-semibold text-white backdrop-blur-md hover:bg-black/45 motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.025] hover:shadow-lg motion-safe:active:scale-[0.98]">
                    {label}
                  </Link>
                ))}
              </nav>

              <a href="#quote" className="mt-4 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700 lg:hidden motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.025] hover:shadow-lg motion-safe:active:scale-[0.98]">
                Request a Move
              </a>
            </div>

            {/* CENTER */}
            <div className="order-3 flex justify-center lg:order-2 lg:col-span-1">
              <VideoCarousel />
            </div>

            {/* RIGHT */}
            <div className="order-2 flex justify-center lg:order-3 lg:col-span-1">
              <ContactForm />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
