import { PRODUCTS } from './data/products';

export const homeMeta = {
  title: 'Home Pandawa, reclaimed teak furniture made to order in Kudus, Indonesia',
  description: 'Family workshop in Kudus, Central Java, making recycled teak sideboards, cabinets and tables to your drawings. Export packing and container loading in-house.',
};

export const privacyMeta = {
  title: 'Privacy policy, Home Pandawa',
  description: 'How Home Pandawa uses your information when you browse the site or contact our workshop.',
};

const labels: Record<string, string> = {
  '/about': 'About Us',
  '/products': 'Products',
  '/production': 'Production & Shipping',
  '/contact': 'Contact',
};

export function pageMetadata(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  if (path === '/') return homeMeta;
  if (path === '/privacy') return privacyMeta;
  const label = path.startsWith('/products/')
    ? PRODUCTS.find(product => '/products/' + product.id === path)?.name ?? 'Product Not Found'
    : labels[path] ?? 'Page Not Found';
  return { ...homeMeta, title: label + ', Home Pandawa' };
}
