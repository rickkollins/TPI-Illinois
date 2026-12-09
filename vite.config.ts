// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";
import path from "node:path";

const config = defineConfig({
  vite: {
    resolve: {
      alias: [
        { find: /^entities\/lib\/decode\.js$/, replacement: path.resolve("node_modules/entities/lib/esm/decode.js") },
        { find: /^entities\/lib\/encode\.js$/, replacement: path.resolve("node_modules/entities/lib/esm/encode.js") },
        { find: /^entities\/lib\/escape\.js$/, replacement: path.resolve("node_modules/entities/lib/esm/escape.js") },
        // Match only the root import; modern entities/decode and entities/escape
        // must resolve through their requesting package's own dependency.
        { find: /^entities$/, replacement: path.resolve("node_modules/entities/lib/esm/index.js") },
      ],
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

export default async (env: Parameters<typeof config>[0]) => {
  Object.assign(process.env, loadEnv(env.mode, process.cwd(), ""));
  return config(env);
};
