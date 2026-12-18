import { renderToString } from 'react-dom/server';
import { StaticRouter, useRoutes } from 'react-router';
import './i18n/config';
import { routes } from './app/routes';
import { PRODUCTS } from './app/data/products';
import { mobileHero } from './app/mobileHero';
import { pageMetadata } from './app/metadata';

export const staticPaths = [
  ...routes[0].children!.flatMap(route => {
    if (route.index) return ['/'];
    if (route.path === 'products/:id') return PRODUCTS.map(product => '/products/' + product.id);
    return route.path && route.path !== '*' ? ['/' + route.path] : [];
  }),
  '/404',
];

function Pages() {
  return useRoutes(routes);
}

export function render(path: string, template: string) {
  const content = renderToString(<StaticRouter location={path}><Pages /></StaticRouter>);
  const meta = pageMetadata(path);
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${meta.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${meta.description}" />`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${content}</div>`);
  if (path !== '/') return html;
  // Use exactly the candidates rendered by next/image to avoid duplicate downloads.
  const hero = content.match(/<img\b[^>]*fetchpriority="high"[^>]*>/i)?.[0];
  const sizes = hero?.match(/ sizes="([^"]+)"/i)?.[1];
  const srcSet = hero?.match(/ srcset="([^"]+)"/i)?.[1];
  if (!sizes || !srcSet) throw new Error('Missing responsive hero image');
  return html.replace('<title>', `<link rel="preload" as="image" type="image/avif" fetchpriority="high" media="${mobileHero.media}" imagesizes="${mobileHero.sizes}" imagesrcset="${mobileHero.srcSet}" />
    <link rel="preload" as="image" type="image/avif" fetchpriority="high" media="(min-width: 640px)" imagesizes="${sizes}" imagesrcset="${srcSet}" />
    <title>`);
}
