import { createHash } from 'node:crypto';
import { mkdir, readFile, stat } from 'node:fs/promises';
import sharp from 'sharp';
import widths from '../src/photo-widths.json' with { type: 'json' };

// Share the same content-addressed URLs between Vite, development SSR and prerendering.
export function imageAssets() {
  const output = 'public/photos/responsive';
  const sizes = [...widths.imageSizes, ...widths.deviceSizes];
  let queue = Promise.resolve();
  return {
    name: 'pandawa-responsive-assets',
    enforce: 'pre',
    async load(id) {
      const file = id.split('?')[0];
      if (!/\/src\/(app\/)?assets\/.*\.(png|jpe?g)$/i.test(file)) return;
      const input = await readFile(file);
      const key = createHash('sha256').update(input).digest('hex').slice(0, 16);
      const format = file.endsWith('-hero.jpeg') ? 'avif' : 'webp';
      queue = queue.then(async () => {
        await mkdir(output, { recursive: true });
        const photo = sharp(input).rotate();
        await Promise.all(sizes.map(async width => {
          const path = `${output}/${key}-${width}.${format}`;
          if ((await stat(path).catch(() => null))?.size) return;
          const resized = photo.clone().resize({ width, withoutEnlargement: true });
          await (format === 'avif' ? resized.avif({ quality: 43 }) : resized.webp({ quality: 76 })).toFile(path);
        }));
      });
      await queue;
      return `export default "/photos/responsive/${key}-${Math.max(...sizes)}.${format}"`;
    },
  };
}
