module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/tests/setupTests.js'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
    '\\.(svg|png|jpg|jpeg|gif)$': '<rootDir>/src/tests/__mocks__/fileMock.js',
    '^(\\.\\./)+utils/env(\\.js)?$': '<rootDir>/src/tests/__mocks__/envMock.js',
    '^\\./env(\\.js)?$': '<rootDir>/src/tests/__mocks__/envMock.js',
  },
};
