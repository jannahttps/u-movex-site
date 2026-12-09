'use client';

import MoveRequestLink from './MoveRequestLink';
import MovingOffer from './MovingOffer';
import { ShieldCheck } from 'lucide-react';
import styles from './MovingOffer.module.css';
import ContactForm from './ContactForm';
import VideoCarousel from './VideoCarousel';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pb-20 pt-36 sm:pt-40 lg:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 scale-[1.08] bg-cover bg-[position:24%_center] bg-no-repeat lg:scale-[1.00] lg:bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.48), rgba(0, 0, 0, 0.48)), url("/florida-crew-hero.webp")`,
          }}
        />
      </div>
      <div className="relative flex min-h-[calc(100vh-96px)] items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-3">

            {/* LEFT */}
            <div className={`order-1 lg:self-start lg:pt-6 ${styles.offer}`}>
              <div className={styles.badge}><ShieldCheck size={16} aria-hidden="true" /> UMOVEX LICENSED LOCAL MOVING</div>
              <h1 className={styles.title}>Movers in Orlando, FL <span>You Can Trust</span></h1>
              <p className={styles.intro}>UMOVEX is an Orlando moving company. Local moves are $150/hour with two movers and a 22-foot truck. Two-hour minimum. No deposit or hidden fees.</p>
              <MovingOffer />

              <MoveRequestLink className="mt-4 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700 lg:hidden motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.025] hover:shadow-lg motion-safe:active:scale-[0.98]">
                Request a Move
              </MoveRequestLink>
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
