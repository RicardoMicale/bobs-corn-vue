import * as buyRoutes from './src/stores/buy/route';
import * as clientRoutes from './src/stores/client/route';

const createFetchRequest = (req) => {
  const url = `http://localhost:5173${req.url}`;

  const headers = new Headers();
  for (const key in req.headers) {
    const value = req.headers[key];
    if (Array.isArray(value)) {
      value.forEach((v) => headers.append(key, v));
    } else if (value !== undefined) {
      headers.set(key, value);
    }
  }

  return new Request(url, {
    method: req.method,
    headers: headers,
  });
};

export default function mockApiPlugin() {
  return {
    name: 'api-route-handler',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        let handlerModule;
        const urlPath = req.url.split('?')[0];

        if (urlPath === '/stores/buy') {
          handlerModule = buyRoutes;
        } else if (urlPath === '/stores/client') {
          handlerModule = clientRoutes;
        } else {
          return next();
        }

        const method = req.method.toUpperCase();
        const handler = handlerModule[method];

        if (!handler) {
          res.statusCode = 405;
          res.end(`Method ${method} not allowed for ${urlPath}`);
          return;
        }

        try {
          const fetchRequest = createFetchRequest(req);

          const fetchResponse = await handler(fetchRequest);

          if (fetchResponse instanceof Response) {
            res.statusCode = fetchResponse.status;
            for (const [key, value] of fetchResponse.headers.entries()) {
              res.setHeader(key, value);
            }

            const body = await fetchResponse.text();
            res.end(body);
            return;
          }
        } catch (e) {
          console.error(`Mock API Error in ${urlPath}:`, e);
          res.statusCode = 500;
          res.end(
            JSON.stringify({
              error: 'Internal Server Error in Mock API',
              details: e.message,
            })
          );
        }
      });
    },
  };
}
