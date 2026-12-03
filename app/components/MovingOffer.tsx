import Link from 'next/link';
import { Box, Building, Building2, CircleCheck, CreditCard, House, ShieldCheck } from 'lucide-react';
import styles from './MovingOffer.module.css';

export default function MovingOffer() {
  return (
    <>
      <section id="pricing" aria-label="Moving rates" className={styles.rate}>
        <div className={styles.amount}>
          <p><strong>$150</strong><small>/ hour</small></p>
          <b>2-hour minimum</b>
        </div>
        <ul className={styles.list}>
          {['2 professional movers', 'Fully equipped 22-foot truck', 'Furniture protection included', 'Disassembly & reassembly', 'No hidden fees', 'No deposit required'].map(feature => (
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
    </>
  );
}
