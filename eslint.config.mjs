import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { settings: {
    next: { rootDir: fileURLToPath(new URL('.', import.meta.url)) },
    react: { version: require('react/package.json').version },
  } },
  { rules: { 'max-lines': ['error', { max: 149, skipBlankLines: false, skipComments: false }] } },
  globalIgnores([
    '**/.next/**',
    '**/.codex/**',
    '**/build/**',
    '**/.gradle/**',
    '**/playwright-report/**',
    '**/test-results/**',
    '**/next-env.d.ts',
  ]),
]);
