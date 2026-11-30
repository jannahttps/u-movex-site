'use client';

import Link from 'next/link';
import { Box, Building, Building2, CircleCheck, CreditCard, House, ShieldCheck } from 'lucide-react';
import styles from './MovingOffer.module.css';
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
            <div className={`order-1 lg:self-start lg:pt-6 ${styles.offer}`}>
              <div className={styles.badge}><ShieldCheck size={16} aria-hidden="true" /> UMOVEX LICENSED LOCAL MOVING</div>
              <h1 className={styles.title}>Movers in Orlando, FL<span>You Can Trust</span></h1>
              <p className={styles.intro}>Reliable local movers in Orlando for apartments, homes, and offices. Professional, efficient and stress-free moving throughout Central Florida.</p>
              <section id="pricing" aria-label="Moving rates" className={styles.rate}>
                <div className={styles.amount}>
                  <p><strong>$150</strong><small>/ hour</small></p>
                  <b>2-hour minimum</b>
                </div>
                <ul className={styles.list}>
                  {['2 professional movers', 'Fully equipped truck', 'Furniture protection included', 'Disassembly & reassembly', 'No hidden fees'].map(feature => (
                    <li key={feature}>
                      <CircleCheck size={15} strokeWidth={2.5} aria-hidden="true" />
                      <span>{feature}{feature === 'Furniture protection included' && <small className={styles.note}>(blankets, shrink wrap &amp; tape)</small>}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <nav aria-label="Moving services" className={styles.services}>
                {[
                  { href: '/local-movers-orlando', first: 'Local', second: 'moves', Icon: House },
                  { href: '/apartment-movers-orlando', first: 'Apartment', second: 'moving', Icon: Building2 },
                  { href: '/packing-services-orlando', first: 'Packing &', second: 'unpacking', Icon: Box },
                  { href: '/office-movers-orlando', first: 'Office', second: 'moving', Icon: Building },
                ].map(({ href, first, second, Icon }) => (
                  <Link key={href} href={href} className={styles.service}>
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                    <span>{first}<br />{second}</span>
                  </Link>
                ))}
              </nav>
              <div className={styles.trust}>
                <span><ShieldCheck size={21} aria-hidden="true" /> Licensed &amp; Insured</span>
                <span><CreditCard size={21} aria-hidden="true" /> Cash · Zelle · Credit Cards</span>
              </div>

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
