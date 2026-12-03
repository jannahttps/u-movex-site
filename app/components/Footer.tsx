'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contacts" className="scroll-mt-40 bg-gray-900 py-12 pb-28 text-white lg:pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-10 md:grid-cols-3">

          {/* LEFT */}
          <div>
            <div className="mb-4 text-3xl font-bold">UMOVEX</div>

            <p className="mb-6 leading-relaxed text-gray-300">
              Reliable movers in Orlando, FL providing local moving services for homes, apartments, and offices.
            </p>

            <div className="flex flex-col gap-2 text-lg font-semibold">
              <a href="tel:+14075579119" className="hover:underline">
                +1 (407) 557-9119
              </a>
              <a
                href="mailto:umovexfl@gmail.com"
                className="text-base font-medium text-gray-300 hover:underline"
              >
                umovexfl@gmail.com
              </a>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="https://maps.app.goo.gl/qCC1fSjMrVBGvbRa6?g_st=ic"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
              >
                <Star className="h-4 w-4 text-blue-400" />
                Google Reviews
              </a>

              <a
                href="https://www.yelp.com/biz/u-movex-orlando#reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
              >
                <Star className="h-4 w-4 text-red-400" />
                Yelp Reviews
              </a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Moving Services</h3>
            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="/local-movers-orlando" className="hover:text-white hover:underline">
                  Local Movers in Orlando
                </Link>
              </li>
              <li>
                <Link href="/apartment-movers-orlando" className="hover:text-white hover:underline">
                  Apartment Movers in Orlando
                </Link>
              </li>
              <li>
                <Link href="/office-movers-orlando" className="hover:text-white hover:underline">
                  Office Movers in Orlando
                </Link>
              </li>
              <li>
                <Link href="/packing-services-orlando" className="hover:text-white hover:underline">
                  Packing Services in Orlando
                </Link>
              </li>
              <li>
                <Link href="/#quote" className="hover:text-white hover:underline">
                  Loading & Unloading Help
                </Link>
              </li>
            </ul>
          </div>

          {/* 🔥 SERVICE AREAS (исправленный блок) */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Service Areas</h3>

            <ul className="space-y-2 text-gray-300">

              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Orlando, FL
                </Link>
              </li>

              <li>
                <Link href="/movers-downtown-orlando-fl" className="hover:text-white hover:underline">
                  Downtown Orlando
                </Link>
              </li>

              <li>
                <Link href="/movers-winter-park-fl" className="hover:text-white hover:underline">
                  Winter Park
                </Link>
              </li>

              <li>
                <Link href="/movers-dr-phillips-fl" className="hover:text-white hover:underline">
                  Dr. Phillips
                </Link>
              </li>

            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-700 pt-6">
          <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">

            <div className="text-center text-sm text-gray-400 md:text-left space-y-1">
              <p>
                © {new Date().getFullYear()} UMOVEX. All rights reserved.
                <span className="mx-2">|</span>
                <Link href="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </Link>
              </p>

              <p className="text-gray-500">
                UMOVEX operates as a DBA of MIAXON LLC.
              </p>
              <p className="text-gray-500">
                Licensed & Insured • Florida Moving Registration #IM4023
              </p>
            </div>

            {/* SOCIAL */}
            <p className="min-w-0 text-center text-sm text-gray-500">Want a website like this? Email me at <a className="hover:underline" href="mailto:jannahttp@gmail.com">jannahttp@gmail.com</a>.</p>
            <div className="flex items-center justify-center gap-3 md:justify-self-end">
              <a
                aria-label="UMOVEX on TikTok"
                href="https://www.tiktok.com/@umovex"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.206 1.743 2.895 2.895 0 0 1 2.328-4.627c.298 0 .584.047.854.132V9.408a6.446 6.446 0 0 0-.854-.056 6.329 6.329 0 1 0 6.323 6.32V8.74a8.16 8.16 0 0 0 4.773 1.526V6.835c-.344 0-.68-.05-1.003-.149Z" /></svg>
              </a>

              <a
                aria-label="UMOVEX on Facebook"
                href="https://www.facebook.com/profile.php?id=61576221543424"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 6H18V2.2a27 27 0 0 0-3.3-.2c-3.3 0-5.5 2-5.5 5.6V11H6v4.2h3.2V23h4.4v-7.8h3.6l.6-4.2h-4.2V8c0-1.2.3-2 1.9-2Z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
