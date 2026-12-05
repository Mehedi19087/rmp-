import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { API_BASE, TENANT_SLUG } from "./src/lib/news-config.js";
import vercelConfig from "./vercel.json" with { type: "json" };

const newsRoutes = vercelConfig.routes
  .filter((route) => route.dest?.startsWith("https://"))
  .map(({ src, methods }) => ({ path: new RegExp(src), method: methods[0] }));

// Mirror the public API rewrites during local development and preview.
function publicNewsProxy(tenant) {
  function install(server) {
    server.middlewares.use((request, response, next) => {
      const url = new URL(request.url, "http://localhost");
      if (!/^\/api\/news(?:\/|$)/.test(url.pathname)) return next();

      const route = newsRoutes.find(({ path, method }) =>
        method === request.method && path.test(url.pathname)
      );
      if (!route) {
        response.writeHead(404, { "Content-Type": "application/json" });
        return response.end(JSON.stringify({ detail: "Not found" }));
      }
      const origin = request.headers.origin;
      const expectedOrigin = `${request.socket.encrypted ? "https" : "http"}://${request.headers.host}`;
      if (request.method === "POST" && origin && origin !== expectedOrigin) {
        response.writeHead(403, { "Content-Type": "application/json" });
        return response.end(JSON.stringify({ detail: "Invalid origin" }));
      }

      const [, path] = url.pathname.match(route.path);
      request.url = `/api/news/${path}/${url.search}`;
      request.headers["x-tenant-slug"] = tenant;
      delete request.headers.authorization;
      delete request.headers.cookie;
      if (request.method === "POST") delete request.headers.origin;
      next();
    });
  }

  return { name: "public-news-proxy", configureServer: install, configurePreviewServer: install };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["NEWS_", "NEXT_PUBLIC_NEWS_"]);
  const target = env.NEWS_API_BASE_URL || API_BASE;
  const tenant = env.NEWS_TENANT_SLUG || TENANT_SLUG;

  return {
    plugins: [
      react(),
      tailwindcss(),
      publicNewsProxy(tenant),
      {
        name: "preconnect-to-news-api",
        transformIndexHtml: () => [{
          tag: "link",
          attrs: { rel: "preconnect", href: new URL(target).origin, crossorigin: "" },
          injectTo: "head",
        }],
      },
    ],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    define: Object.fromEntries(
      ["NEWS_API_BASE_URL", "NEWS_TENANT_SLUG", "NEXT_PUBLIC_NEWS_API_BASE_URL", "NEXT_PUBLIC_NEWS_TENANT_SLUG"]
        .map((key) => [`import.meta.env.${key}`, JSON.stringify(env[key] || "")])
    ),
    server: {
      port: 3000,
      proxy: { "/api/news/": { target, changeOrigin: true } },
    },
  };
});
