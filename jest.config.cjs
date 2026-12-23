module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/**/*.test.ts', '**/**/*.test.mts'],
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    '^.+\\.mts$': 'ts-jest',
    '^.+\\.js$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules/(?!fast-check|pure-rand)'
  ],
  collectCoverageFrom: ['src/**/*.ts'],
  coverageDirectory: 'coverage',
  // Reduce memory usage per worker to prevent OOM crashes
  maxWorkers: 2,
};