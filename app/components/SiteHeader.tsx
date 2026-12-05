'use client';

import MoveRequestLink from './MoveRequestLink';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, Menu, X } from 'lucide-react';

const navigation = [["/#services","Services"],["/#pricing","Pricing"],["/#reviews","Reviews"],["/#contacts","Contacts"]] as const;

function ContactLinks({ mobile = false, solid }: { mobile?: boolean; solid: boolean }) {
  const style = `inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border ${solid ? 'border-slate-200 text-slate-700 hover:bg-slate-100' : 'border-white/20 bg-white/10 text-white hover:bg-white/20'} motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.025] hover:shadow-lg motion-safe:active:scale-[0.98]`;

  return (
    <div className="flex items-center justify-end gap-1.5">
      <a href="mailto:umovexfl@gmail.com" aria-label="Email UMOVEX" title="Email UMOVEX" className={`${style} gap-1.5 ${mobile ? '' : 'border-transparent bg-transparent px-1 text-[11px]'}`}>
        <Mail size={16} aria-hidden="true" />
        {!mobile && 'umovexfl@gmail.com'}
      </a>
      <a href="https://wa.me/14076396520" aria-label="Chat on WhatsApp" title="WhatsApp" className={style}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>
      <a href="https://m.me/687900914400667" aria-label="Chat on Facebook Messenger" title="Facebook Messenger" className={style}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 512 512" fill="currentColor"><path d="M256.55 8C116.52 8 8 110.34 8 248.57c0 72.3 29.71 134.78 78.07 177.94 8.35 7.51 6.63 11.86 8.05 58.23A19.92 19.92 0 0 0 122 502.31c52.91-23.3 53.59-25.14 62.56-22.7C337.85 521.8 504 423.7 504 248.57 504 110.34 396.59 8 256.55 8zm149.24 185.13l-73 115.57a37.37 37.37 0 0 1-53.91 9.93l-58.08-43.47a15 15 0 0 0-18 0l-78.37 59.44c-10.46 7.93-24.16-4.6-17.11-15.67l73-115.57a37.36 37.36 0 0 1 53.91-9.93l58.06 43.46a15 15 0 0 0 18 0l78.41-59.38c10.44-7.98 24.14 4.54 17.09 15.62z" /></svg>
      </a>
    </div>
  );
}

type SiteHeaderProps = {
  dark?: boolean;
};

export default function SiteHeader({ dark = false }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [previewToolbar, setPreviewToolbar] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(() => {
      setPreviewToolbar(window.location.hostname.startsWith('deploy-preview-'));
      onScroll();
    });
    window.addEventListener('scroll', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isSolid = dark || scrolled;

  const headerClasses = isSolid
    ? 'bg-white/94 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.08)]'
    : 'bg-gradient-to-b from-black/50 to-transparent';

  const navTextClasses = isSolid
    ? 'text-slate-700 hover:text-blue-600'
    : 'text-white/95 hover:text-white';

  const desktopPhoneClasses = isSolid
    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-[0_10px_24px_rgba(37,99,235,0.28)]'
    : 'bg-white text-slate-900 hover:bg-slate-100 shadow-[0_10px_24px_rgba(0,0,0,0.14)]';

  const burgerClasses = isSolid
    ? 'border-slate-300 text-slate-900 bg-white'
    : 'border-white/20 text-white bg-white/10 backdrop-blur-sm';

  const logoClasses = isSolid
    ? 'opacity-100'
    : 'opacity-95 drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerClasses}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-8">
          <Link
            href="/"
            className="flex items-center min-w-0 justify-self-start"
            aria-label="UMOVEX home"
          >
            <img
              src="/logo.webp"
              alt="UMOVEX Orlando Movers"
              className={`h-12 w-auto max-w-full object-contain sm:h-14 lg:h-[72px] motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.025] hover:shadow-lg motion-safe:active:scale-[0.98] ${logoClasses}`}
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
            {navigation.map(([href, label]) => (
              <Link key={href} href={href} className={`text-sm font-semibold transition whitespace-nowrap ${navTextClasses}`}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            <Link href="/get-a-quote" className="hidden lg:inline-flex rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold whitespace-nowrap text-white hover:bg-blue-700">Get a Free Quote</Link>
            <div className="hidden justify-items-stretch gap-1 lg:grid">
              <a href="tel:+14075579119" className={`flex items-center justify-center gap-2.5 rounded-2xl px-4 py-2.5 text-base font-bold whitespace-nowrap ${desktopPhoneClasses} motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-[1.025] hover:shadow-lg motion-safe:active:scale-[0.98]`}>
                <Phone size={20} aria-hidden="true" /> +1 (407) 557-9119
              </a>
              <ContactLinks solid={isSolid} />
            </div>

            <a
              href="tel:+14075579119"
              className="lg:hidden bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-[0_10px_24px_rgba(37,99,235,0.28)] hover:bg-blue-700 transition"
              aria-label="Call UMOVEX now"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>

            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`lg:hidden w-11 h-11 rounded-xl border flex items-center justify-center transition ${burgerClasses}`}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div className={`mx-4 flex justify-end border-t py-1 sm:mx-6 lg:hidden ${isSolid ? 'border-slate-200' : 'border-white/20'}`}>
          <ContactLinks mobile solid={isSolid} />
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        id="mobile-site-menu"
        inert={!open}
        className={`fixed right-0 top-0 h-full w-80 max-w-[88vw] bg-white z-50 shadow-2xl transform transition duration-300 lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 space-y-4">
          <Link href="/" onClick={() => setOpen(false)} className="block">
            <img
              src="/logo.webp"
              alt="UMOVEX Orlando Movers"
              className="h-14 w-auto max-w-[270px] object-contain mb-6"
            />
          </Link>

          <Link href="/get-a-quote" onClick={() => setOpen(false)} className="block font-semibold text-blue-700">Get a Free Quote</Link>
          {navigation.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block font-semibold text-slate-900">
              {label}
            </Link>
          ))}

          <a
            href="tel:+14075579119"
            className="block mt-6 bg-blue-600 text-white text-center py-3 rounded-xl font-bold hover:bg-blue-700 transition"
          >
            Call Now
          </a>

          <a
            href="tel:+14075579119"
            className="block text-center py-3 rounded-xl border border-slate-300 font-semibold text-slate-900"
          >
            +1 (407) 557-9119
          </a>
        </div>
      </div>

      <div className={`fixed left-4 right-4 lg:hidden z-40 ${previewToolbar ? "bottom-16" : "bottom-3"}`}>
        <div className="flex gap-3 bg-white/95 backdrop-blur shadow-[0_14px_34px_rgba(15,23,42,0.16)] rounded-xl p-2 border border-slate-200">
          <a
            href="tel:+14075579119"
            className="flex-1 bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Call Now
          </a>
          <MoveRequestLink
            className="flex-1 border border-slate-300 text-center py-3 rounded-lg font-semibold text-slate-900 hover:bg-slate-50 transition"
          >
            Request a Move
          </MoveRequestLink>
        </div>
      </div>
    </>
  );
}
