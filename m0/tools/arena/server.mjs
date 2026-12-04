import { createReadStream } from 'node:fs';
import { mkdir, realpath, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { port: { type: 'string', default: '4476' } } });
const port = Number(values.port);
if (!/^\d+$/.test(values.port) || port < 1 || port > 65535) {
  throw new Error('--port에는 1~65535 사이의 포트 번호를 지정하세요.');
}

const root = fileURLToPath(new URL('../../../', import.meta.url));
const sfxRoot = resolve(root, 'web/assets/sfx/s4');
const logRoot = resolve(root, 'playlogs');
const mounts = [
  ['/web/assets/sfx/s4/', sfxRoot],
  ['/web/', resolve(root, 'web')],
  ['/m0/', resolve(root, 'm0')],
];
const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.ogg', 'audio/ogg'],
  ['.png', 'image/png'],
]);
const maxLogBytes = 16 * 1024 * 1024;
let lastLogTimestamp = 0;

function respond(response, status, body, type = 'text/plain; charset=utf-8') {
  response.writeHead(status, { 'Content-Type': type });
  response.end(body);
}

function sendJson(response, status, body) {
  respond(response, status, JSON.stringify(body), mimeTypes.get('.json'));
}

async function saveLog(request, response) {
  let bytes = 0;
  const chunks = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes <= maxLogBytes) chunks.push(chunk);
  }
  if (bytes > maxLogBytes) {
    sendJson(response, 413, { ok: false, reason: '로그 본문은 16 MiB 이하여야 합니다.' });
    return;
  }

  const body = Buffer.concat(chunks);
  try {
    JSON.parse(body.toString('utf8'));
  } catch {
    sendJson(response, 400, { ok: false, reason: '유효한 JSON 본문이 필요합니다.' });
    return;
  }

  await mkdir(logRoot, { recursive: true });
  for (;;) {
    lastLogTimestamp = Math.max(Date.now(), lastLogTimestamp + 1);
    const timestamp = new Date(lastLogTimestamp).toISOString().replace(/:/g, '-');
    const path = `${logRoot}/arena-${timestamp}.json`;
    try {
      await writeFile(path, body, { flag: 'wx' });
      sendJson(response, 200, { ok: true, path });
      return;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
}

function isWithin(directory, filePath) {
  const child = relative(directory, filePath);
  return child !== '' && child !== '..' && !child.startsWith(`..${sep}`) && !isAbsolute(child);
}

async function serveStatic(pathname, request, response) {
  const mount = mounts.find(([prefix]) => pathname.startsWith(prefix));
  if (mount) {
    const [prefix, directory] = mount;
    const relativePath = pathname.slice(prefix.length);
    const filePath = resolve(directory, relativePath);
    if (isWithin(directory, filePath)) {
      try {
        const base = await realpath(directory);
        const file = await realpath(filePath);
        if (isWithin(base, file)) {
          const info = await stat(file);
          if (info.isFile()) {
            response.writeHead(200, {
              'Content-Type': mimeTypes.get(extname(file).toLowerCase()) ?? 'application/octet-stream',
              'Content-Length': info.size,
            });
            if (request.method === 'HEAD') response.end();
            else await pipeline(createReadStream(file), response);
            return;
          }
        }
      } catch (error) {
        if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
      }
    }
  }
  respond(response, 404, '파일을 찾을 수 없습니다.');
}

async function handleRequest(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  let pathname;
  try {
    pathname = decodeURIComponent(request.url.split('?')[0]);
  } catch {
    respond(response, 400, '잘못된 경로입니다.');
    return;
  }
  if (pathname.includes('\\') || pathname.includes('\0') || pathname.includes(':') ||
      pathname.split('/').some((segment) => /[. ]$/.test(segment))) {
    respond(response, 404, '파일을 찾을 수 없습니다.');
    return;
  }

  if (pathname === '/save-log' && request.method === 'POST') {
    await saveLog(request, response);
  } else if (request.method === 'GET' || request.method === 'HEAD') {
    await serveStatic(pathname, request, response);
  } else {
    response.setHeader('Allow', pathname === '/save-log' ? 'POST' : 'GET, HEAD');
    respond(response, 405, '지원하지 않는 요청 방식입니다.');
  }
}

const server = createServer((request, response) => {
  handleRequest(request, response).catch((error) => {
    console.error(error);
    if (response.destroyed || response.headersSent) response.destroy();
    else sendJson(response, 500, { ok: false, reason: '서버에서 요청을 처리할 수 없습니다.' });
  });
});
server.listen(port, '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${port}/web/arena.html`);
});
