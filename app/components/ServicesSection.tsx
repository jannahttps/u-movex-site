import { readdirSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { ArrowRight, Box, Building2, House, Laptop } from 'lucide-react';
import WorkGallery from './WorkGallery';
import styles from './ServicesSection.module.css';

const coverPhoto = 'umovex26.webp';

const services = [
  { title: 'Local', detail: 'Moves', href: '/local-movers-orlando', Icon: House },
  { title: 'Apartment', detail: 'Moving', href: '/apartment-movers-orlando', Icon: Building2 },
  { title: 'Packing &', detail: 'Unpacking', href: '/packing-services-orlando', Icon: Box },
  { title: 'Office', detail: 'Moving', href: '/office-movers-orlando', Icon: Laptop },
];

export function MovingWorkGallery() {
  const photos = readdirSync(path.join(process.cwd(), 'public/work-gallery'), { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name !== '03-UMOVEX-crew-beside-the-moving-truck.webp' && /\.(webp|avif|jpe?g|png)$/i.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => {
      if (a === b) return 0;
      if (a === coverPhoto) return -1;
      if (b === coverPhoto) return 1;
      return a.localeCompare(b, 'en', { numeric: true });
    })
    .map(name => ({
      src: '/work-gallery/' + encodeURIComponent(name),
      alt: name === coverPhoto ? 'Two UMOVEX movers beside their branded moving truck' : name.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' '),
    }));

  return <WorkGallery photos={photos} />;
}

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Moving Services</p>
        <h2 id="services-heading">Professional Moving Services in Orlando, FL</h2>
        <p className={styles.intro}>From local residential moves to apartment relocation, office moving, and packing help, UMOVEX provides clear, reliable moving solutions designed to keep your move organized and stress-free.</p>
      </header>
      <MovingWorkGallery />
      <nav className={styles.services} aria-label="Explore moving services">
        {services.map(({ title, detail, href, Icon }) => (
          <Link href={href} key={href} className={styles.link}>
            <Icon size={34} aria-hidden="true" />
            <span>{title}<br />{detail}</span>
            <ArrowRight size={23} aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <p className={styles.intro}>Reliable local movers in Orlando for apartments, homes, and offices. Professional, efficient and stress-free moving throughout Central Florida.</p>
    </section>
  );
}
