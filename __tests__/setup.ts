
import 'react-native-gesture-handler/jestSetup';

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

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
