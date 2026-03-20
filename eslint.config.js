import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'server/dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
    },
    rules: {
      'no-console':                          'warn',
      'no-eval':                             'error',
      'no-new-func':                         'error',
      'no-implied-eval':                     'error',
      'eqeqeq':                             ['error', 'always'],
      'prefer-const':                        'error',
      'no-var':                              'error',
      '@typescript-eslint/no-unused-vars':  ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  // Server files run in Node.js — console logging is intentional
  {
    files: ['server/src/**/*.ts'],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': 'off' },
  },
);
