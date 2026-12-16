import { access, readFile, writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  appType: 'custom',
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { render } = await server.ssrLoadModule('/src/prerender.tsx');
  const shell = await readFile('dist/index.html', 'utf8');
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
  await writeFile('dist/app.html', shell);
  await mkdir('dist/privacy', { recursive: true });
  for (const path of ['/', '/privacy']) {
    // Vite's development SSR loader returns source paths for imported gallery photos.
    const html = render(path, shell).replace(/src="\/(src\/assets\/[^"]+)"/g, (_, src) => {
      const asset = manifest[decodeURIComponent(src)];
      assert.ok(asset, `Missing production asset for ${src}`);
      return `src="/${asset.file}"`;
    });
    assert.equal(html.match(/<h1\b/g)?.length, 1, `Expected one H1 on ${path}`);
    assert.match(html, /<a [^>]*href="\/privacy"/);
    const links = html.match(/<a [^>]*href="https:\/\/wa\.me\/[^>]+>/g) ?? [];
    assert.ok(links.length, `No WhatsApp link on ${path}`);
    for (const link of links) {
      assert.match(link, /data-cta="whatsapp"/);
      assert.match(link, /href="https:\/\/wa\.me\/6285168628421\?text=[^"]+"/);
    }
    if (path === '/') {
      assert.match(html, /<h2\b/);
      assert.match(html, /fetchpriority="high"/i);
      const photos = new Set(html.match(/\/photos\/responsive\/[\w-]+\.(?:avif|webp)/g));
      assert.ok(photos.size, 'No optimized photos in the static homepage');
      await Promise.all([...photos].map(photo => access('dist' + photo)));
    }
    await writeFile(path === '/' ? 'dist/index.html' : 'dist/privacy/index.html', html);
  }
} finally {
  await server.close();
}
