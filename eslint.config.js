import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import n from 'eslint-plugin-n';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const tsFiles = '**/*.{ts,tsx}';

export const ignores = {
  name: 'habits/ignores',
  ignores: ['**/node_modules/**', '**/dist/**', '**/generated/**', '**/coverage/**'],
};

export const baseConfig = [
  ignores,
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    name: 'habits/typescript',
    files: [tsFiles],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
];

export const frontendConfig = [
  {
    name: 'habits/frontend-react',
    files: [tsFiles],
    ...react.configs.flat.recommended,
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      globals: globals.browser,
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat['jsx-runtime'].rules,
      'react/prop-types': 'off',
    },
  },
  {
    name: 'habits/frontend-hooks',
    files: [tsFiles],
    ...reactHooks.configs.flat.recommended,
  },
];

export const backendConfig = [
  {
    name: 'habits/backend-node',
    files: ['**/*.ts'],
    ...n.configs['flat/recommended-module'],
    languageOptions: {
      ...n.configs['flat/recommended-module'].languageOptions,
      globals: {
        ...globals.node,
        ...n.configs['flat/recommended-module'].languageOptions?.globals,
      },
    },
    settings: {
      n: {
        tryExtensions: ['.ts', '.js', '.json', '.node'],
      },
    },
    rules: {
      ...n.configs['flat/recommended-module'].rules,
      // TypeScript + NodeNext (.js specifiers) and workspace/dev deps
      'n/no-missing-import': 'off',
      'n/no-unpublished-import': 'off',
      'n/no-unsupported-features/es-syntax': ['error', { ignores: ['modules'] }],
    },
  },
];

function withFiles(configs, files) {
  return configs.map((config) => (config.ignores ? config : { ...config, files }));
}

export default [
  ...baseConfig,
  ...withFiles(frontendConfig, ['packages/frontend/**/*.{ts,tsx}']),
  ...withFiles(backendConfig, ['packages/backend/**/*.ts']),
  eslintConfigPrettier,
];
