import { fileURLToPath } from 'node:url';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite-plus';

// `convex dev` writes the deployment URL to packages/convex/.env.local.
// A real environment variable (CI, `convex deploy --cmd`) wins over the file.
const convexDir = fileURLToPath(new URL('../../packages/convex', import.meta.url));

export default defineConfig(({ mode }) => {
  const convexEnv = loadEnv(mode, convexDir, ['VITE_CONVEX_URL', 'CONVEX_URL']);
  const convexUrl =
    process.env.VITE_CONVEX_URL ?? convexEnv.VITE_CONVEX_URL ?? convexEnv.CONVEX_URL ?? '';

  return {
    server: { port: 3000 },
    resolve: { tsconfigPaths: true },
    define: {
      'import.meta.env.VITE_CONVEX_URL': JSON.stringify(convexUrl),
    },
    plugins: [tanstackStart(), react()],
  };
});
