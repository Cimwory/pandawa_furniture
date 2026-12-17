import { access, readFile, writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { imageAssets } from './image-assets.mjs';

const server = await createServer({
  configFile: false,
  plugins: [imageAssets()],
  appType: 'custom',
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { render, staticPaths } = await server.ssrLoadModule('/src/prerender.tsx');
  const shell = await readFile('dist/index.html', 'utf8');
  for (const path of staticPaths) {
    const html = render(path, shell);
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
    }
    const photos = new Set(html.match(/\/photos\/responsive\/[\w-]+\.(?:avif|webp)/g));
    await Promise.all([...photos].map(photo => access('dist' + photo)));
    assert.doesNotMatch(html, /src="\/src\//);
    assert.doesNotMatch(html, /class="reveal (?!is-visible)/, `Hidden initial text on ${path}`);
    if (path === '/contact') {
      assert.match(html, /<main\b[\s\S]*?mailto:Yusavitocompanies@gmail\.com[\s\S]*?<\/main>/);
    }
    const directory = path === '/' || path === '/404' ? 'dist' : 'dist' + path;
    await mkdir(directory, { recursive: true });
    await writeFile(directory + (path === '/404' ? '/404.html' : '/index.html'), html);
  }
  console.log(`Rendered ${staticPaths.length} HTML pages`);
} finally {
  await server.close();
}
