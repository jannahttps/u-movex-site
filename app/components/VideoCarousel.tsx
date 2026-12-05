'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function VideoCarousel() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [autoplayFailed, setAutoplayFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videos = [
    {
      id: 1,
      thumbnail: '/videos/thumb1.jpg',
      title: 'Professional Loading',
      src: '/videos/video1.mp4'
    },
    {
      id: 2,
      thumbnail: '/videos/thumb2.jpg',
      title: 'Careful Packing',
      src: '/videos/video2.mp4'
    },
    {
      id: 3,
      thumbnail: '/videos/thumb3.jpg',
      title: 'Happy Customers',
      src: '/videos/video3.mp4'
    },
    {
      id: 4,
      thumbnail: '/videos/thumb4.jpg',
      title: 'Reliable Transport',
      src: '/videos/video4.mp4'
    }
  ];

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    let active = true;
    const attach = () => {
      if (!videoElement.hasAttribute('src') && videoElement.dataset.src) {
        videoElement.src = videoElement.dataset.src;
      }
    };
    const play = () => {
      attach();
      videoElement.play().then(() => {
        if (active) setAutoplayFailed(false);
      }).catch((error) => {
        if (active && error.name !== 'AbortError') setAutoplayFailed(true);
      });
    };
    const mobile = window.matchMedia('(max-width: 1023px)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!mobile.matches) return;
      if (entry.intersectionRatio >= 0.35) play();
      else videoElement.pause();
    }, { threshold: [0, 0.35] });
    const nearby = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        attach();
        nearby.disconnect();
      }
    }, { rootMargin: '200px 0px' });
    const sync = () => {
      nearby.disconnect();
      observer.disconnect();
      if (mobile.matches) {
        videoElement.pause();
        nearby.observe(videoElement);
        observer.observe(videoElement);
      } else play();
    };
    sync();
    mobile.addEventListener('change', sync);
    return () => {
      active = false;
      nearby.disconnect();
      observer.disconnect();
      mobile.removeEventListener('change', sync);
    };
  }, [currentVideo]);

  const handlePlay = () => {
    setAutoplayFailed(false); // Скрываем сообщение при ручном воспроизведении
  };

  return (
    <div className="flex w-full max-w-96 flex-col items-center px-4 sm:px-0">
      <div className="relative w-full">
        <video
          key={videos[currentVideo].src}
          ref={videoRef}
          data-src={videos[currentVideo].src}
          controls
          loop
          playsInline
          muted
          preload="metadata"
          poster="/umovex-hero.jpg"
          onPlay={handlePlay}
          className="aspect-[3/5] w-full max-w-96 rounded-2xl shadow-2xl border-4 border-white/20 object-cover"
        >
          Your browser does not support video.
        </video>

        {autoplayFailed && (
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/40 text-white text-sm font-medium pointer-events-none rounded-2xl">
            Press play to watch
          </div>
        )}

        {/* Кнопка назад */}
        <div className="absolute -left-4 top-1/2 transform -translate-y-1/2">
          <button 
            aria-label="Previous video"
            onClick={() => setCurrentVideo(currentVideo > 0 ? currentVideo - 1 : videos.length - 1)}
            className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-lg"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
        </div>

        {/* Кнопка вперёд */}
        <div className="absolute -right-4 top-1/2 transform -translate-y-1/2">
          <button 
            aria-label="Next video"
            onClick={() => setCurrentVideo(currentVideo < videos.length - 1 ? currentVideo + 1 : 0)}
            className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors cursor-pointer shadow-lg"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Индикаторы */}
      <div className="flex gap-2 mt-6">
        {videos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentVideo(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              index === currentVideo ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
