import NextImage, { type ImageLoaderProps } from 'next/image.js';
import { ImageConfigContext } from 'next/dist/shared/lib/image-config-context.shared-runtime.js';
import { imageConfigDefault } from 'next/dist/shared/lib/image-config.js';
import widths from '../../photo-widths.json';
import { mobileHero } from '../mobileHero';

// Node exposes the CommonJS default differently from Vite's browser bundle.
const Image = ('default' in NextImage ? NextImage.default : NextImage) as typeof NextImage;
const imageConfig = { ...imageConfigDefault, ...widths };
const tileConfig = { ...imageConfig, deviceSizes: [200, 384, 640], imageSizes: [] };
const assetLoader = ({ src, width }: ImageLoaderProps) => src.replace(/-\d+(?=\.(webp|avif)$)/, `-${width}`);

export function AssetPhoto({ src, alt, sizes, eager = false, className = 'object-cover' }: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <ImageConfigContext.Provider value={sizes === '200px' ? tileConfig : imageConfig}>
      <Image src={src} alt={alt} sizes={sizes} loader={assetLoader} fill draggable={false}
        className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'low'} />
    </ImageConfigContext.Provider>
  );
}

const photoLoader = ({ src, width }: ImageLoaderProps) => {
  const format = /\/(hero-|oldwood-pile|process-warehouse)/.test(src) ? 'avif' : 'webp';
  return src.replace('/photos/', '/photos/responsive/').replace(/\.jpg$/, `-${width}.${format}`);
};

// The second value is the focal point for object-fit: cover.
const photos = {
  'hero-workshop': ['A man stands among reclaimed teak boards inside an old Javanese house being dismantled.', '0% 45%'],
  'hero-logs': ['Logs stacked outdoors with their round cut ends facing the camera.', '50% 42%'],
  'hero-timber-stack': ['Close view of the grain and saw marks on the ends of stacked timber boards.', '50% 50%'],
  'oldwood-pile': ['Old teak boards, some still painted green, lean against a brick wall.', '70% 65%'],
  'process-joinery': ['A mortise joint above a slatted panel on an unfinished teak cabinet.', '45% 50%'],
  'process-sanding': ['Tools on a workbench and sawdust on the floor in the sanding corner.', '50% 48%'],
  'process-unfinished': ['A one-door teak cabinet before finishing.', '50% 50%'],
  'process-warehouse': ['A long aisle between rows of furniture awaiting packing in the Kudus warehouse.', '50% 62%'],
  arrival: ['A shipping container being unloaded beside a road under a blue sky abroad.', '50% 64%'],
  'sink-raw': ['A pile of raw river stones before carving.', '50% 52%'],
  'sink-carving': ['A stone craftsman shapes a rectangular sink by hand.', '48% 54%'],
  'sink-yard': ['Rows of finished natural stone sinks in the stone yard.', '50% 60%'],
  'sink-detail': ['A round cream stone sink with a polished rim and a rough, gold-veined exterior.', '50% 65%'],
} as const;

export type PhotoName = keyof typeof photos;

export function Photo({ name, sizes, eager = false }: { name: PhotoName; sizes: string; eager?: boolean }) {
  const [alt, objectPosition] = photos[name];
  const background = name === 'hero-workshop';
  const immediate = eager || name.startsWith('hero-');
  const image = (
    <ImageConfigContext.Provider value={imageConfig}>
      <Image
        src={`/photos/${name}.jpg`}
        alt={alt}
        fill
        loader={photoLoader}
        sizes={sizes}
        loading={immediate ? 'eager' : 'lazy'}
        fetchPriority={background || eager ? 'high' : immediate ? 'auto' : 'low'}
        style={{ objectFit: 'cover', objectPosition, filter: 'none', mixBlendMode: 'normal' }}
      />
    </ImageConfigContext.Provider>
  );
  if (!background) return image;
  return (
    <picture>
      <source type="image/avif" {...mobileHero} />
      {image}
    </picture>
  );
}
