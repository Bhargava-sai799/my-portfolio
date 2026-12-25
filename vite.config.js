import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MAX_BODY_BYTES = 100 * 1024; // 100 KB

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }

  const apiDevPlugin = {
    name: 'api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.startsWith('/api/')) {
          const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost:5173'}`);
          const pathname = urlObj.pathname;

          if (pathname !== '/api/contact') {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'API route not found.' }));
            return;
          }

          let body = {};
          if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
            let bytes = 0;
            let oversized = false;
            const rawBody = await new Promise((resolve) => {
              const chunks = [];
              req.on('data', (chunk) => {
                bytes += chunk.length;
                if (bytes > MAX_BODY_BYTES) {
                  oversized = true;
                  req.destroy();
                  resolve('');
                  return;
                }
                chunks.push(chunk);
              });
              req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
              req.on('error', () => resolve(''));
            });

            if (oversized) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Request payload too large.' }));
              return;
            }

            try {
              body = JSON.parse(rawBody || '{}');
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Invalid JSON request body.' }));
              return;
            }
          }

          const query = Object.fromEntries(urlObj.searchParams.entries());

          const vercelRes = {
            statusCode: 200,
            headers: {},
            setHeader(name, val) {
              this.headers[name.toLowerCase()] = val;
              res.setHeader(name, val);
            },
            status(code) {
              this.statusCode = code;
              res.statusCode = code;
              return this;
            },
            json(obj) {
              res.statusCode = this.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(obj));
            },
            send(content) {
              res.statusCode = this.statusCode;
              if (typeof content === 'object' && !Buffer.isBuffer(content)) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(content));
              } else {
                res.end(content);
              }
            }
          };

          const mockReq = {
            method: req.method,
            headers: req.headers,
            url: req.url,
            socket: req.socket,
            body,
            query
          };

          try {
            const module = await import('./api/contact.js');
            return await module.default(mockReq, vercelRes);
          } catch (err) {
            console.error('Dev server handler error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Internal server error.' }));
            return;
          }
        }

        next();
      });
    }
  };

  return {
    plugins: [react(), tailwindcss(), apiDevPlugin],
  };
});
