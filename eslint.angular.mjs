import nx from '@nx/eslint-plugin';
import baseConfig from './eslint.config.mjs';

export default [
  ...baseConfig,
  ...nx.configs['flat/angular'],
  ...nx.configs['flat/angular-template'],
  {
    files: ['**/*.ts'],
    rules: {
      // Angular 22 added Eager to preserve existing change detection.
      '@angular-eslint/prefer-on-push-component-change-detection': 'warn',
    },
  },
];
