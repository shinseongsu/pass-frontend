import { globalIgnores } from 'eslint/config';

// Every code file stays under 150 lines, blank lines and comments included.
export const maxLines = {
  rules: { 'max-lines': ['error', { max: 149, skipBlankLines: false, skipComments: false }] },
};

export const ignores = globalIgnores([
  '**/.next/**',
  '**/.expo/**',
  '**/.codex/**',
  '**/build/**',
  '**/dist/**',
  '**/.gradle/**',
  '**/playwright-report/**',
  '**/test-results/**',
  '**/next-env.d.ts',
  '**/expo-env.d.ts',
]);
