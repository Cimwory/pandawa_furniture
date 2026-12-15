import widths from '../photo-widths.json';

export const mobileHero = {
  media: '(max-width: 639px)',
  sizes: '(orientation: landscape) and (max-height: 540px) 38vw, calc(100vw - 32px)',
  srcSet: [...widths.imageSizes, ...widths.deviceSizes]
    .filter(width => width <= 768)
    .map(width => `/photos/responsive/hero-mobile-${width}.avif ${width}w`)
    .join(', '),
};
