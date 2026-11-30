import { readdirSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { ArrowRight, Box, Building2, House, Laptop } from 'lucide-react';
import WorkGallery from './WorkGallery';
import styles from './ServicesSection.module.css';

const coverPhoto = '03-UMOVEX-crew-beside-the-moving-truck.webp';

const services = [
  { title: 'Local', detail: 'Moves', href: '/local-movers-orlando', Icon: House },
  { title: 'Apartment', detail: 'Moving', href: '/apartment-movers-orlando', Icon: Building2 },
  { title: 'Packing &', detail: 'Unpacking', href: '/packing-services-orlando', Icon: Box },
  { title: 'Office', detail: 'Moving', href: '/office-movers-orlando', Icon: Laptop },
];

export default function ServicesSection() {
  const photos = readdirSync(path.join(process.cwd(), 'public/work-gallery'), { withFileTypes: true })
    .filter(entry => entry.isFile() && /\.(webp|avif|jpe?g|png)$/i.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => {
      if (a === b) return 0;
      if (a === coverPhoto) return -1;
      if (b === coverPhoto) return 1;
      return a.localeCompare(b, 'en', { numeric: true });
    })
    .map(name => ({
      src: '/work-gallery/' + encodeURIComponent(name),
      alt: name.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' '),
    }));

  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Moving Services</p>
        <h2 id="services-heading">Professional Moving Services in Orlando, FL</h2>
        <p className={styles.intro}>From local residential moves to apartment relocation, office moving, and packing help, UMOVEX provides clear, reliable moving solutions designed to keep your move organized and stress-free.</p>
      </header>
      <WorkGallery photos={photos} />
      <nav className={styles.services} aria-label="Explore moving services">
        {services.map(({ title, detail, href, Icon }) => (
          <Link href={href} key={href} className={styles.link}>
            <Icon size={34} aria-hidden="true" />
            <span>{title}<br />{detail}</span>
            <ArrowRight size={23} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
