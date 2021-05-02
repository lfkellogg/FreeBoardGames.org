module.exports = {
  testEnvironment: 'node',
  globalSetup: 'react-screenshot-test/global-setup',
  globalTeardown: 'react-screenshot-test/global-teardown',
  testMatch: ['**/?(*.)+(screenshot).[jt]s?(x)'],
  transform: {
    '^.+\\.[t|j]sx?$': 'babel-jest', // or ts-jest
    '^.+\\.module\\.css$': 'react-screenshot-test/css-modules-transform',
    '^.+\\.css$': 'react-screenshot-test/css-transform',
    '^.+\\.scss$': 'react-screenshot-test/sass-transform',
    '^.+\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga|md)$':
      'react-screenshot-test/asset-transform',
  },

  // from jest.config.js
  transformIgnorePatterns: ['node_modules/.+\\.js'],
  rootDir: 'src/',
  // roots: ['<rootDir>', '<rootDir>/../server'],
  setupFilesAfterEnv: ['../jest.setup.ts'],
  moduleNameMapper: {
    '\\.png.*$': '<rootDir>/infra/common/helpers/__mocks__/emptyModule.js',
  },
  modulePaths: ['<rootDir>'],
};
