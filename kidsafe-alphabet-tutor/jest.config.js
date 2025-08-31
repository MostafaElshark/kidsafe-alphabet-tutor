/** Jest configuration for the KidSafe Alphabet Tutor project.
 *
 * This minimal configuration uses the jsdom test environment and sets up
 * testing-library expectations.  For a fully fledged configuration you
 * could integrate ts-jest or babel-jest, but this keeps the example
 * lightweight and avoids pulling in additional tooling.
 */
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};