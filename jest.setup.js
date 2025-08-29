
// Mock gesture handler if available
try {
  require('react-native-gesture-handler/jestSetup');
} catch (e) {
  // Module not found, continue without it
}

// Mock Expo modules
jest.mock('expo-router', () => ({
  Stack: 'Stack',
  Tabs: 'Tabs',
  Redirect: 'Redirect',
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock React Native Reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});
