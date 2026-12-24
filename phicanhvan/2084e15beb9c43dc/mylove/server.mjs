import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ...Array.from({length: 11}, (_, i) => ['flowers/' + String(i + 1).padStart(2, '0') + '.png', 'image/png']),
  ['flowers/credits.txt', 'text/plain; charset=utf-8'],
  ['garden-rose.png', 'image/png'],
  ['bootstrap-grid.min.css', 'text/css'], ['index.html', 'text/html'], ['style.css', 'text/css'], ['app.js', 'text/javascript'], ['illustration.js', 'text/javascript']
]);
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  if (path === '/' || path === '/mylove') {
    res.writeHead(302, {Location: '/mylove/'}).end();
    return;
  }
  const file = path === '/mylove/' ? 'index.html' : path.slice('/mylove/'.length);
  if (!path.startsWith('/mylove/') || !assets.has(file)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, {'Content-Type': assets.get(file)}).end(body);
  } catch {
    res.writeHead(500).end();
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/mylove/'));
