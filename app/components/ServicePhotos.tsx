import type { Metadata } from 'next';

const crewPhoto = '/work-gallery/umovex26.webp';
const crewAlt = 'Two UMOVEX movers beside their moving truck outside an apartment building';

export function serviceMetadata(
  path: string, title: string, description: string,
  preview = { title, description },
): Metadata {
  const url = new URL(path, 'https://umovex.com').href;
  const images = [{ url: crewPhoto, width: 960, height: 1280, alt: crewAlt }];
  return {
    title, description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: { type: 'website', siteName: 'UMOVEX', url, ...preview, images },
    twitter: { card: 'summary_large_image', ...preview, images },
  };
}

export function CrewPortrait() {
  return (
    <img src={crewPhoto} width={960} height={1280} alt={crewAlt} loading="eager" fetchPriority="high"
      className="aspect-[4/3] w-full rounded-3xl object-cover object-[center_65%] shadow-2xl lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:aspect-[3/4]" />
  );
}

const gallery = {
  bed: { file: 'services/crew-bed-frame.webp', width: 720, height: 960, alt: 'UMOVEX mover beside a wooden bed frame with the slats in place' },
  lift: { file: 'services/blanket-wrapped-furniture-on-lift.webp', width: 720, height: 960, alt: 'Mover with a blanket-wrapped piece of furniture on the truck lift' },
  wrap: { file: '05-Furniture-wrapped-for-moving.webp', width: 880, height: 550, alt: 'Furniture secured with black stretch wrap before loading' },
  blanket: { file: '04-Furniture-protected-with-a-moving-blanket.webp', width: 880, height: 550, alt: 'Tall furniture padded with a quilted moving blanket and wrapped for transport' },
  truck: { file: 'protected-furniture-in-truck.webp', width: 740, height: 740, alt: 'Padded furniture stacked inside the UMOVEX moving truck' },
};

export function WorkPhotos({ photos }: { photos: (keyof typeof gallery)[] }) {
  return (
    <div aria-label="Photos of our moving work" role="group" className="grid grid-cols-2 gap-3">
      {photos.map((key, index) => {
        const photo = gallery[key];
        return (
          <img key={key} src={`/work-gallery/${photo.file}`} width={photo.width} height={photo.height}
            alt={photo.alt} loading="lazy" decoding="async"
            className={index === 0 ? 'col-span-2 aspect-[2/1] w-full rounded-2xl object-cover' : 'aspect-square w-full rounded-2xl object-cover'} />
        );
      })}
    </div>
  );
}
