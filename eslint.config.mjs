import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import expo from 'eslint-config-expo/flat.js';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { ignores, maxLines } from '@pass/config/eslint-base';

// React Native code (app and native design system) uses Expo rules, everything else Next rules.
const native = ['apps/mobile/**', 'packages/ds-native/**'];
const require = createRequire(new URL('./apps/web/package.json', import.meta.url));

export default defineConfig([
  {
    ignores: native,
    extends: [...nextVitals, ...nextTs],
    settings: {
      next: {
        rootDir: ['apps/web', 'apps/admin'].map((dir) =>
          fileURLToPath(new URL(`./${dir}/`, import.meta.url)),
        ),
      },
      react: { version: require('react/package.json').version },
    },
  },
  { files: native.map((dir) => `${dir.slice(0, -3)}/**/*.{js,jsx,ts,tsx}`), extends: [expo] },
  maxLines,
  ignores,
]);
