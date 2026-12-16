import widths from '../photo-widths.json';

export const mobileHero = {
  media: '(max-width: 639px)',
  sizes: '100vw',
  srcSet: [...widths.imageSizes, ...widths.deviceSizes]
    .filter(width => width <= 768)
    .map(width => `/photos/responsive/hero-mobile-${width}.avif ${width}w`)
    .join(', '),
};
