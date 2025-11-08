/**
 * Stryker Mutation Testing Configuration
 * 
 * Location: stryker.conf.js (root directory)
 * Run with: npm run test:mutation
 * 
 * Mutation testing introduces small changes (mutations) to your code
 * and checks if your tests catch them. If tests don't fail, the mutation
 * "survives" - indicating a gap in test coverage.
 * 
 * Screenshots: Run `npm run test:mutation` and check the HTML report
 * in .stryker-tmp/reports/mutation/html/index.html
 */

export default {
  packageManager: 'npm',
  reporters: ['html', 'clear-text', 'progress'],
  testRunner: 'vitest',
  coverageAnalysis: 'perTest',
  mutate: [
    'src/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
    '!src/**/*.spec.{js,jsx}',
    '!src/__tests__/**',
    '!src/setupTests.js',
    '!src/main.jsx',
    '!src/data/**',
  ],
  // Ignore test files from mutation (but they still need to be in sandbox)
  ignorePatterns: [
    'node_modules',
    '.stryker-tmp',
    'coverage',
    'dist',
  ],
  // Thresholds for mutation score
  thresholds: {
    high: 80,
    low: 70,
    break: 60,
  },
  // Timeout for each test run
  timeoutMS: 60000,
  // Number of concurrent test runners
  concurrency: 2,
  // Log level
  logLevel: 'info',
  // Vitest configuration
  vitest: {
    configFile: 'vite.config.js',
  },
}

