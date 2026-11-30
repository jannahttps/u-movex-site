'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import platforms from '../data/review-platforms.json';
import styles from './ReviewsSection.module.css';

type ReviewItem = {
  name: string;
  rating: number;
  text: string;
};

export default function ReviewsSection() {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews: ReviewItem[] = [
    {
      name: 'Mari M.',
      rating: 5,
      text: 'Exceptional service! Honest, no hidden fees. Movers were quick to respond, arrived on time, and handled everything with great care. Highly recommend U-MOVEX for a stress-free move!',
    },
    {
      name: 'Karima',
      rating: 5,
      text: 'UMOVEX delivered a flawless, stress-free move. On time, professional, thoughtful, and highly efficient. No surprises, no hidden fees. Truly a gold standard in moving services!',
    },
    {
      name: 'Jake W.',
      rating: 5,
      text: 'Best moving experience I’ve ever had. Everything was seamless, communication was clear, and there were no hidden fees. They worked fast and with great care. Highly recommend!',
    },
    {
      name: 'J B.',
      rating: 5,
      text: 'Daniel and his crew were amazing. They packed, moved, and unloaded everything quickly and carefully. Great value and a very professional attitude. Highly recommend!',
    },
    {
      name: 'Rohan D.',
      rating: 5,
      text: 'Dani and his partner were excellent. Everything was packed properly and moved without damage. Best movers I’ve dealt with. Highly recommended!',
    },
    {
      name: 'Sarita M.',
      rating: 5,
      text: 'UMOVEX did a fantastic job moving my mom’s furniture. They were prompt, patient, and super accommodating. I would absolutely use them again.',
    },
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const review = reviews[currentReview];

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>5-Star Reviews</p>
          <h2 id="reviews-heading">What Clients Say About UMOVEX</h2>
          <div className={styles.stars} aria-hidden="true">★★★★★</div>
          <p className={styles.intro}>Real feedback from happy customers who trusted us with their move in Orlando and across Central Florida.</p>
        </header>

        <ul className={styles.platforms} aria-label="Customer ratings by platform">
          {platforms.map(platform => (
            <li key={platform.name} className={styles.card}>
              <h3><span className={styles.logo} data-brand={platform.name} aria-hidden="true" />{platform.name}</h3>
              <strong className={styles.score}>{platform.rating.toFixed(1)}<span className="sr-only"> out of 5</span></strong>
              <span className={styles.smallStars} aria-hidden="true">★★★★★</span>
              <span className={styles.count}>{platform.count} reviews</span>
              <a href={platform.url} target="_blank" rel="noopener noreferrer" aria-label={`Read UMOVEX reviews on ${platform.name}`}>Read reviews →</a>
            </li>
          ))}
        </ul>

        <div className={styles.slider} role="region" aria-label="Customer testimonials">
          <div className={styles.testimonial} aria-live="polite" aria-atomic="true">
            <div className={styles.stars} aria-hidden="true">{'★'.repeat(review.rating)}</div>
            <blockquote>“{review.text}”</blockquote>
            <p className={styles.author}>{review.name}</p>
            <p className={styles.caption}>{review.rating}-star client experience</p>
          </div>
          <button type="button" onClick={prevReview} className={styles.prev} aria-label="Previous review"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={nextReview} className={styles.next} aria-label="Next review"><ChevronRight aria-hidden="true" /></button>
        </div>
        <div className={styles.dots}>
          {reviews.map(({ name }, i) => (
            <button key={name} type="button" aria-label={`Go to review ${i + 1}`} aria-current={i === currentReview ? 'true' : undefined} onClick={() => setCurrentReview(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
