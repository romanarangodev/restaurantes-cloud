
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleAuth } from 'google-auth-library';

const PORT = Number(process.env.PORT || 8080);
const API_URL = process.env.API_URL;

if (!API_URL) {
  throw new Error('Falta la variable API_URL');
}

const auth = new GoogleAuth();
const client = await auth.getIdTokenClient(API_URL);

const publicDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../www'
);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const allowedApiPaths = [
  /^\/api\/menus\/?$/,
  /^\/api\/menus\/[0-9]+\/?$/,
  /^\/api\/items\/?$/,
  /^\/api\/items\/[0-9]+\/?$/,
  /^\/api\/sections\/[0-9]+\/items\/?$/,
  /^\/api\/sections\/[0-9]+\/items\/[0-9]+\/?$/,
];

const allowedMethods = [
  'GET',
  'HEAD',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
];

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');

    if (url.pathname.startsWith('/api/')) {
      if (
        !allowedMethods.includes(req.method) ||
        !allowedApiPaths.some((regex) => regex.test(url.pathname))
      ) {
        res.writeHead(403);
        res.end('Operacion no permitida');
        return;
      }

      const target = new URL(
        url.pathname + url.search,
        API_URL
      );

      const headers = await client.getRequestHeaders();

      const requestHeaders = {
        Authorization: headers.get('Authorization'),
        Accept: 'application/json',
      };

      if (req.headers['content-type']) {
        requestHeaders['Content-Type'] =
          req.headers['content-type'];
      }

      const chunks = [];

      for await (const chunk of req) {
        chunks.push(chunk);
      }

      const body = Buffer.concat(chunks);

      const response = await fetch(target, {
        method: req.method,
        headers: requestHeaders,
        body: ['GET', 'HEAD'].includes(req.method)
          ? undefined
          : body.length > 0 ? body : undefined,
        redirect: 'manual',
      });

      res.writeHead(response.status, {
        'Content-Type':
          response.headers.get('content-type') ||
          'application/json',
        'Cache-Control': 'no-store',
      });

      if (
        req.method === 'HEAD' ||
        response.status === 204
      ) {
        res.end();
      } else {
        res.end(Buffer.from(await response.arrayBuffer()));
      }

      return;
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405);
      res.end();
      return;
    }

    const decodedPath = decodeURIComponent(url.pathname);
    const requestedFile = path.resolve(
      publicDir,
      '.' + decodedPath
    );

    if (
      requestedFile !== publicDir &&
      !requestedFile.startsWith(publicDir + path.sep)
    ) {
      res.writeHead(403);
      res.end();
      return;
    }

    let file = requestedFile;

    try {
      const info = await stat(file);
      if (!info.isFile()) {
        file = path.join(publicDir, 'index.html');
      }
    } catch {
      file = path.join(publicDir, 'index.html');
    }

    const content = await readFile(file);

    res.writeHead(200, {
      'Content-Type':
        mimeTypes[path.extname(file)] ||
        'application/octet-stream',
      'Cache-Control': file.endsWith('index.html')
        ? 'no-cache'
        : 'public, max-age=3600',
    });

    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (error) {
    console.error(error);
    res.writeHead(500);
    res.end('Error interno del servidor');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Frontend admin escuchando en puerto ${PORT}`);
});
