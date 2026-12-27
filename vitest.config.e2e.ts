import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_TYPE: 'sqlite',
      DATABASE_PATH: ':memory:',
      MS_BEFORE_OUTDATED: '3600000',
      THROTTLE_LIMIT: '10',
    },
  },
});
