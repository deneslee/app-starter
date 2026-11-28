// Workspace-wide format and lint settings for `vp check`.
// Package configs (apps/web, packages/*) hold only dev, build and test settings.
import { oxfmt, oxlint } from 'oxc-config-mantine';
import { defineConfig } from 'vite-plus';

const generated = [
  '**/dist',
  '**/.output',
  '**/.tanstack',
  '**/.convex',
  '**/routeTree.gen.ts',
  '**/convex/_generated',
];

export default defineConfig({
  fmt: {
    ...oxfmt,
    ignorePatterns: [
      ...oxfmt.ignorePatterns,
      ...generated,
      '*.html',
      '*.yml',
      '*.yaml',
      '*.json',
      '*.css',
      '*.md',
    ],
  },
  lint: {
    ...oxlint,
    ignorePatterns: ['**/*.{mjs,cjs,js,d.ts,d.mts}', ...generated],
    // Type errors come from `pnpm typecheck` (tsc per package).
    options: { typeAware: true, typeCheck: false },
  },
});
