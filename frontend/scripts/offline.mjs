import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, posix, resolve } from 'node:path';

const studio = process.argv.includes('--studio');
// Reuse the Pages demo in memory. No server, service worker or docs/ writes.
const result = await build({
  mode: 'pages',
  // Only the optional fitting room uses an embedded document. All of its
  // preferences and timer records stay inside that frame's in-memory store.
  define: studio ? {
    'import.meta.env.VITE_COVER_STUDIO': '"1"',
    'location.search': 'window.studioQuery',
    'window.location.search': 'window.studioQuery',
    localStorage: 'window.studioStorage',
  } : {},
  build: {
    write: false,
    copyPublicDir: false,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    modulePreload: false,
    cssCodeSplit: false,
  },
});
const { output } = result;
const html = output.find(item => item.fileName === 'index.html').source;
const entry = output.find(item => item.isEntry);
const imports = {};
const uri = (type, data) => `data:${type};base64,${Buffer.from(data).toString('base64')}`;
const icon = uri('image/svg+xml', await readFile('public/icon.svg'));
const notices = await Promise.all(['AirDeskVerse', 'AirDeskInk'].map(
  name => readFile(`public/fonts/${name}-OFL.txt`, 'utf8'),
));

// Put artwork in one table shared by CSS, gallery previews and exports. This
// also keeps full-size images out of the base64-encoded JavaScript modules.
const artwork = new Map();
function imageId(data) {
  if (!artwork.has(data)) artwork.set(data, artwork.size);
  return artwork.get(data);
}
const css = output.find(item => item.fileName.endsWith('.css')).source.replace(
  /url\(["']?(data:image\/webp;base64,[\w+/=]+)["']?\)/g, (_, data) => `var(--art${imageId(data)})`);
const backgrounds = artwork.size;

// Data modules have no directory for relative imports. Name each module in the
// import map so lazy scenes and their imports back into the entry share one copy.
for (const chunk of output.filter(item => item.type === 'chunk')) {
  let code = chunk.code;
  for (const id of new Set([...chunk.imports, ...chunk.dynamicImports])) {
    const path = posix.relative(posix.dirname(chunk.fileName), id);
    const relative = path.startsWith('.') ? path : `./${path}`;
    if (!code.includes(relative)) throw Error(`Missing import: ${relative}`);
    code = code.replaceAll(relative, id);
  }
  for (const cover of new Set(code.match(/\.\/demo\/cover_\w+\.jpg/g))) {
    code = code.replaceAll(cover, uri('image/jpeg', await readFile(`public/${cover}`)));
  }
  code = code.replace(/"(data:image\/(?:webp|jpeg);base64,[\w+/=]+)"/g, (_, data) => `offlineArt[${imageId(data)}]`);
  imports[chunk.fileName] = uri('text/javascript', code);
}

const media = `<script>
  const offlineArt = ${JSON.stringify([...artwork.keys()])};
  for (let i = 0; i < ${backgrounds}; i++)
    document.documentElement.style.setProperty('--art' + i, 'url(' + offlineArt[i] + ')');
</script>`;
const page = html
  .replace(/<link rel="manifest"[^>]+>/, '')
  .replace('./icon.svg', icon)
  .replace('<title>AirDesk</title>', () =>
    `<title>AirDesk · 离线演示</title>\n<script type="text/plain" id="font-licenses">${notices.join('\n')}</script>`)
  .replace(/<link rel="stylesheet"[^>]+>/, () => `${media}<style>${css}</style>`)
  .replace(/<script type="module"[^>]+><\/script>/, () =>
    `<script type="importmap">${JSON.stringify({ imports })}</script>\n    <script type="module">import "${entry.fileName}"</script>`);
if (!page.includes('type="importmap"') || /<link rel="stylesheet"|<script[^>]+ src=|url\(["']?\.?\//.test(page)) {
  throw Error('Unexpected external files in offline build');
}
const file = resolve(process.argv.slice(2).find(arg => arg !== '--studio')
  ?? (studio ? 'dist-offline/Studio.html' : 'dist-offline/AirDesk.html'));
const deliverable = studio
  ? (await readFile(new URL('./studio.html', import.meta.url), 'utf8'))
    .replace('/* PLAYER */', () => JSON.stringify(page).replaceAll('<', '\\u003c'))
  : page;
await mkdir(dirname(file), { recursive: true });
await writeFile(file, deliverable);
console.log(`AirDesk offline: ${file} (${(Buffer.byteLength(deliverable) / 1048576).toFixed(2)} MiB)`);
