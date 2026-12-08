import { Box, Calendar, Headset, MapPin, Shield, ShieldCheck, Star, Tag, Users } from 'lucide-react';
import styles from './WhyChooseUsSection.module.css';

const benefits = [
  { title: 'Transparent Pricing With No Hidden Fees', Icon: Tag },
  { title: 'Licensed, Insured, and Professional', Icon: ShieldCheck },
  { title: 'Experienced Movers Who Handle Items With Care', Icon: Users },
  { title: 'Protection for Floors, Walls, and Doorways', Icon: Box },
  { title: 'Fast Quotes and Friendly Customer Support', Icon: Headset },
  { title: 'Flexible Scheduling for Busy Orlando Clients', Icon: Calendar },
];

type Props = {
  label?: string;
  heading?: React.ReactNode;
  children?: React.ReactNode;
};

export default function WhyChooseUsSection({
  label = 'Why Clients Choose Us',
  heading = <>Why Choose UMOVEX for Your <span>Orlando Move</span></>,
  children,
}: Props) {
  return (
    <section id="why-choose-us" aria-labelledby="why-heading" className={styles.section}>
      <div className={styles.photo}>
        <img src="/why-choose-umovex.webp" width={683} height={860} loading="lazy"
          alt="UMOVEX movers carrying wrapped furniture to their truck" />
      </div>
      <div className={styles.content}>
        <header>
          <p className={styles.label}>{label}</p>
          <h2 id="why-heading">{heading}</h2>
          {children ?? <p className={styles.intro}>We focus on what matters most during a move: clear communication, careful handling, reliable scheduling, and professional service.</p>}
        </header>
        <ul className={styles.grid}>
          {benefits.map(({ title, Icon }) => (
            <li key={title} tabIndex={0}><span className={styles.icon}><Icon aria-hidden="true" /></span><h3>{title}</h3></li>
          ))}
        </ul>
        <ul className={styles.trust}>
          <li><Shield aria-hidden="true" />Licensed &amp; Insured</li>
          <li><Star aria-hidden="true" />5-Star Customer Reviews</li>
          <li><MapPin aria-hidden="true" />Proudly Serving Orlando &amp; Central Florida</li>
        </ul>
      </div>
    </section>
  );
}
